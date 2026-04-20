// 点击摄像头发送消息
function onSelected(json) {
  console.log('UpdateSelectedObjs12', json)
  if (json.includes('SurvCam')) {
    window.parent.postMessage(
      {
        type: 'SurvCam',
        payload: {
          message: json,
        },
      },
      '*',
    )
  } else {
    window.parent.postMessage(
      {
        type: 'tunnelPageRouter',
        payload: {
          message: json,
        },
      },
      '*',
    )
  } 
}

// 添加消息监听
window.addEventListener('message', function(event) {
  if (event.data.type === 'ShowCoalFlow') {
    ShowCoalFlow(event.data.payload)
  }
  if (event.data.type === 'ShowWindFlow') {
    ShowWinFlow(event.data.payload)
  }
  if (event.data.type === 'ShowSurvCam') {
    ShowSurvCam(event.data.payload)
  }
})
