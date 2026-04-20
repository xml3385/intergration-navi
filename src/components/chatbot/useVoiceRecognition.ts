import { ref } from 'vue';
import { message } from 'ant-design-vue';
import Recorder from 'recorder-core';
import 'recorder-core/src/engine/pcm';
interface VoiceRecognitionOptions {
  onTextUpdate?: (text: string) => void;
}

export function useVoiceRecognition(options: VoiceRecognitionOptions = {}) {
  const isRecording = ref(false);
  const websocket = ref<WebSocket | null>(null);
  const mediaRecorder = ref<MediaRecorder | null>(null);
  const audioContext = ref<AudioContext | null>(null);
  //const audioProcessor = ref<ScriptProcessorNode | null>(null);
  const audioProcessor = ref<GainNode | null>(null);
  const destinationNode = ref<MediaStreamAudioDestinationNode | null>(null);
  const audioSource = ref<MediaStreamAudioSourceNode | null>(null);
  const rec = ref<any | null>(null);

  const recognizedText = ref('');
  const currentRecognizedText = ref('');
  const lastSentenceCount = ref(0);

  const initWebSocket = (): Promise<WebSocket> => {
    return new Promise<WebSocket>((resolve, reject) => {
      const wsUrl = `/api/asr/ws`;
      const ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        const config = {
          mode: '2pass',
          wav_name: 'question_' + Date.now(),
          is_speaking: true,
          wav_format: 'pcm',
          chunk_size: [5, 10, 5],
          audio_fs: 16000,
          itn: true,
        };
        ws.send(JSON.stringify(config));
        resolve(ws);
      };

      ws.onerror = (error) => {
        reject(error);
      };


      ws.onmessage = (event) => {
        try {
          const result = JSON.parse(event.data);

          if (result.text) {
            if (result.mode === '2pass-online') {
              currentRecognizedText.value += result.text;
              const fullText = recognizedText.value + currentRecognizedText.value;
              options.onTextUpdate?.(fullText);
            } else if (result.mode === '2pass-offline') {
              recognizedText.value += result.text;
              currentRecognizedText.value = '';
              options.onTextUpdate?.(recognizedText.value);
            } else if (result.is_final) {
              recognizedText.value += result.text;
              currentRecognizedText.value = '';
              options.onTextUpdate?.(recognizedText.value);
            }
          }
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };

      ws.onclose = (event) => {
        if (currentRecognizedText.value) {
          recognizedText.value += currentRecognizedText.value;
          currentRecognizedText.value = '';
          options.onTextUpdate?.(recognizedText.value);
        }

        if (event.code !== 1000 && isRecording.value) {
          message.warning('WebSocket连接已断开');
          isRecording.value = false;
        }
      };
    });
  };

  const cleanupAudioResources = async () => {
    if (audioProcessor.value) {
      try {
        audioProcessor.value.disconnect();
      } catch (e) {
        console.warn('断开 processor 时出错:', e);
      }
      rec.value.stop();
      rec.value = null;

      audioProcessor.value = null;
    }

    if (audioSource.value) {
      try {
        audioSource.value.disconnect();
      } catch (e) {
        console.warn('断开 source 时出错:', e);
      }
      audioSource.value = null;
    }

    if (audioContext.value) {
      try {
        await audioContext.value.close();
      } catch (e) {
        console.warn('关闭 audioContext 时出错:', e);
      }
      audioContext.value = null;
    }

    if (mediaRecorder.value && (mediaRecorder.value as any).stream) {
      const tracks = (mediaRecorder.value as any).stream.getTracks();
      tracks.forEach((track: MediaStreamTrack) => {
        try {
          track.stop();
        } catch (e) {
          console.warn('停止轨道时出错:', e);
        }
      });
      mediaRecorder.value = null;
    }
  };

  const startRecording = async () => {
    try {
      if (isRecording.value) {
        stopRecording();
        await new Promise((resolve) => setTimeout(resolve, 100));
      }

      await cleanupAudioResources();

      recognizedText.value = '';
      currentRecognizedText.value = '';
      lastSentenceCount.value = 0;
      options.onTextUpdate?.('');

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          sampleRate: 16000,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: false,
        },
      });

      websocket.value = await initWebSocket();

      audioContext.value = new AudioContext({ sampleRate: 16000 });
      audioSource.value = audioContext.value.createMediaStreamSource(stream);
      //audioProcessor.value = audioContext.value.createScriptProcessor(4096, 1, 1);

      // 修改为创建增益节点并设置增益值为0.5（50%）
      audioProcessor.value = audioContext.value.createGain();
      audioProcessor.value.gain.value = 0.2;

      // 创建目标节点
      destinationNode.value = audioContext.value.createMediaStreamDestination();

      // 连接节点: 源 -> 增益 -> 目标
      audioSource.value.connect(audioProcessor.value);
      audioProcessor.value.connect(destinationNode.value);

      // 获取处理后的音频流
      const processedStream = destinationNode.value.stream;
      //console.log('已创建增益处理后的音频流，增益值: 0.5 (50%)');

      // 3. 使用处理后的音频流创建录音对象
      rec.value = Recorder({
        type: 'pcm',
        sampleRate: 16000, // 采样率 - 必须与浏览器实际提供的采样率一致
        bitRate: 16, // 比特率
        sourceStream: processedStream, // 使用处理后的音频流
        onProcess: (buffers: any, powerLevel: number, bufferDuration: number, bufferSampleRate: number) => {
          if (!isRecording.value || !websocket.value || websocket.value.readyState !== WebSocket.OPEN) {
            return;
          }
          // 发送语音数据到服务器
          // buffers 中存储的是原始 PCM 数据
          if (buffers && buffers.length > 0) {
            const pcmData = buffers[buffers.length - 1];
            if (pcmData && pcmData.length > 0) {
              try {
                websocket.value!.send(pcmData.buffer);
              } catch (error) {
                console.error('发送音频数据失败:', error);
              }
            }
          }
        },
      });
      rec.value.open(
        function () {
          //打开麦克风授权获得相关资源
          //rec.start() 此处可以立即开始录音，但不建议这样编写，因为open是一个延迟漫长的操作，通过两次用户操作来分别调用open和start是推荐的最佳流程
          //创建可视化，指定一个要显示的div
          //if(Recorder.WaveView)wave=Recorder.WaveView({elem:".recwave"});
          //success&&success();
        },
        function (msg, isUserNotAllow) {
          //用户拒绝未授权或不支持
          console.log((isUserNotAllow ? 'UserNotAllow，' : '') + '无法录音:' + msg);
        }
      );

      // 启动录制
      rec.value.start();
      //wsConnector.wsSend(new Int16Array(pcmData));

      // audioProcessor.value.onaudioprocess = (e) => {
      //   if (!isRecording.value || !websocket.value || websocket.value.readyState !== WebSocket.OPEN) {
      //     return;
      //   }

      //   const inputData = e.inputBuffer.getChannelData(0);
      //   const pcmData = new Int16Array(inputData.length);
      //   for (let i = 0; i < inputData.length; i++) {
      //     const s = Math.max(-1, Math.min(1, inputData[i]));
      //     pcmData[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
      //   }

      //   try {
      //     websocket.value!.send(pcmData.buffer);
      //   } catch (error) {
      //     console.error('发送音频数据失败:', error);
      //   }
      // };

      // audioSource.value.connect(audioProcessor.value);
      // audioProcessor.value.connect(audioContext.value.destination);

      mediaRecorder.value = { stream } as any;

      isRecording.value = true;
      message.success('开始录音');
    } catch (error) {
      console.error('Failed to start recording:', error);
      message.error('无法访问麦克风，请检查权限设置');
    }
  };

  const stopRecording = () => {
    isRecording.value = false;

    try {
      // 先停止 Recorder 录制
      if (rec.value) {
        try {
          rec.value.stop();
          rec.value = null;
        } catch (e) {
          console.warn('停止 Recorder 时出错:', e);
        }
      }

      if (audioProcessor.value) {
        try {
          audioProcessor.value.disconnect();
        } catch (e) {
          console.warn('断开 processor 时出错:', e);
        }
        audioProcessor.value.disconnect();
        audioProcessor.value = null;
        audioProcessor.value = null;
      }

      if (audioSource.value) {
        try {
          audioSource.value.disconnect();
        } catch (e) {
          console.warn('断开 source 时出错:', e);
        }
        audioSource.value = null;
      }

      if (mediaRecorder.value && (mediaRecorder.value as any).stream) {
        const tracks = (mediaRecorder.value as any).stream.getTracks();
        tracks.forEach((track: MediaStreamTrack) => {
          try {
            track.stop();
          } catch (e) {
            console.warn('停止轨道时出错:', e);
          }
        });
        mediaRecorder.value = null;
      }

      if (audioContext.value) {
        const ctx = audioContext.value;
        audioContext.value = null;
        ctx.close().catch((e) => {
          console.warn('关闭 audioContext 时出错:', e);
        });
      }

      if (websocket.value && websocket.value.readyState === WebSocket.OPEN) {
        try {
          websocket.value.send(JSON.stringify({ is_speaking: false }));
          message.success('录音结束，等待最终识别结果...');

          setTimeout(() => {
            if (websocket.value) {
              if (currentRecognizedText.value) {
                recognizedText.value += currentRecognizedText.value;
                currentRecognizedText.value = '';
                options.onTextUpdate?.(recognizedText.value);
              }
              websocket.value.close();
              websocket.value = null;
            }
          }, 3000);
        } catch (e) {
          console.error('发送结束标志时出错:', e);
          if (websocket.value) {
            websocket.value.close();
            websocket.value = null;
          }
        }
      } else {
        if (websocket.value) {
          websocket.value.close();
          websocket.value = null;
        }
      }

      message.success('录音已停止');
    } catch (error) {
      console.error('Failed to stop recording:', error);
      message.error('停止录音失败');
      isRecording.value = false;
    }
  };

  const toggleRecording = () => {
    if (isRecording.value) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const cleanup = () => {
    if (isRecording.value) {
      stopRecording();
    }
  };

  return {
    isRecording,
    recognizedText,
    currentRecognizedText,
    startRecording,
    stopRecording,
    toggleRecording,
    cleanup,
  };
}
