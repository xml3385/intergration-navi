<template>
  <div class="z-10 relative w-[99%]">
    <!-- 气泡对齐容器 -->
    <div class="mb-4 md:mb-6 group">
      <!-- AI消息气泡 -->
      <div
          class="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-lg py-2 px-4 md:py-3 md:px-5 break-words relative shadow-lg transition-all inline-block max-w-full">
        <!-- 加载状态 -->
        <div v-if="message.loading" class="text-gray-400">
          <span class="inline-flex gap-1 md:gap-2">
            <span class="w-2 h-2 md:w-3 md:h-3 bg-blue-400 rounded-full animate-bounce" style="animation-delay: 0s"></span>
            <span class="w-2 h-2 md:w-3 md:h-3 bg-blue-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></span>
            <span class="w-2 h-2 md:w-3 md:h-3 bg-blue-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></span>
          </span>
          {{ loadingText }}
        </div>

        <!-- 正常内容 -->
        <div v-else>
          <!-- RAG 检索状态 / 结果 -->
          <div v-if="showRetrievalStatus" class="mb-3 pb-3 border-b border-[rgba(255,255,255,0.1)] md:mb-4 md:pb-4">
            <!-- 检索中 -->
            <div v-if="isRetrieving" class="text-xs md:text-sm text-gray-400 flex items-center gap-2">
              <Loader2 class="w-4 h-4 md:w-5 md:h-5 animate-spin text-blue-400" />
              <span>检索规程中...</span>
            </div>

            <!-- 检索完成 -->
            <div v-else-if="message.retrievalItems && message.retrievalItems.length > 0" class="text-xs md:text-sm">
              <div class="flex items-center gap-2 text-blue-400 hover:text-blue-300 cursor-pointer transition-colors"
                @click="toggleReferences">
                <component :is="showReferences ? ChevronDown : ChevronRight" class="w-4 h-4 md:w-5 md:h-5" />
                <BookOpen class="w-4 h-4 md:w-5 md:h-5" />
                <span>
                  已检索到 {{ message.retrievalItems.length }} 条参考规程
                </span>
              </div>

              <!-- 引用列表 -->
              <div v-if="showReferences" class="mt-2 space-y-1 pl-5 md:mt-3 md:space-y-2">
                <div v-for="(item, index) in message.retrievalItems" :key="index"
                  class="flex items-center gap-2 text-gray-400 hover:text-blue-300 hover:underline cursor-pointer transition-colors"
                  @click="handleReferenceClick(item)">
                  <span class="truncate">
                    {{ item.law_file }}
                    {{ item.clause ? `- ${item.clause}` : '' }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- AI回答内容（图表前后的两段文字） -->
          <div
            v-if="renderedContentBefore"
            class="markdown-body text-gray-100"
            v-html="renderedContentBefore"
          ></div>

          <!-- ECharts 图表（出现在原始 JSON 所在的位置） -->
          <EChartsRenderer
            v-if="chartOption"
            :option="chartOption"
            class="mt-3 md:mt-4 "
          />

          <div
            v-if="renderedContentAfter"
            class="markdown-body text-gray-100 mt-3 md:mt-4 w-full"
            v-html="renderedContentAfter"
          ></div>
        </div>

        <!-- 操作按钮 -->
        <div
          v-if="!message.loading"
          class="flex justify-end mt-2 space-x-2 md:mt-3 md:space-x-3"
        >
          <Copy
            class="w-4 h-4 md:w-5 md:h-5 cursor-pointer text-gray-400 hover:text-gray-200 hover:bg-[rgba(255,255,255,0.1)] p-0.5 rounded-md transition-colors"
            @click="handleCopy"
          />
          <RefreshCw
            class="w-4 h-4 md:w-5 md:h-5 cursor-pointer text-gray-400 hover:text-gray-200 hover:bg-[rgba(255,255,255,0.1)] p-0.5 rounded-md transition-colors"
            @click="handleRegenerate"
          />
          <ThumbsUp
            :class="liked ? 'fill-blue-400 text-blue-400' : 'text-gray-400'"
            class="w-4 h-4 md:w-5 md:h-5 cursor-pointer hover:text-gray-200 hover:bg-[rgba(255,255,255,0.1)] p-0.5 rounded-md transition-colors"
            @click="handleLike"
          />
          <ThumbsDown
            :class="disliked ? 'fill-red-400 text-red-400' : 'text-gray-400'"
            class="w-4 h-4 md:w-5 md:h-5 cursor-pointer hover:text-gray-200 hover:bg-[rgba(255,255,255,0.1)] p-0.5 rounded-md transition-colors"
            @click="handleDislike"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { message as antMessage } from 'ant-design-vue';
import { Copy, RefreshCw, ThumbsUp, ThumbsDown, BookOpen, ChevronRight, ChevronDown, Loader2 } from 'lucide-vue-next';
import MarkdownIt from 'markdown-it';
import EChartsRenderer from './EChartsRenderer.vue';
import type { ChatMessage, RetrievalItem } from '../types';

interface Props {
  message: ChatMessage;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'regenerate', message: ChatMessage): void;
  (e: 'reference-click', item: RetrievalItem): void;
}>();

const liked = ref(false);
const disliked = ref(false);
const showReferences = ref(false);

// 使用从消息传入的检索状态
const isRetrieving = computed(() => props.message.isRetrieving || false);

// 显示检索状态的条件
const showRetrievalStatus = computed(() => {
  return isRetrieving.value || (props.message.retrievalItems && props.message.retrievalItems.length > 0);
});

// 加载文本
const loadingText = computed(() => {
  if (isRetrieving.value) {
    return '检索规程中...';
  }
  return '正在思考...';
});

// 切换引用显示
const toggleReferences = () => {
  showReferences.value = !showReferences.value;
};

// 初始化 markdown-it
const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  breaks: true,
});

/**
 * 规范化 Markdown 文本：
 * 1. 若整段被多余的 ``` 包裹，则解包（AI 可能把说明文字误包成代码块）
 * 2. 移除行首 4+ 空格，避免被误解析为代码块
 */
const normalizeMarkdown = (text: string): string => {
  if (!text) return '';
  let result = text.trim();
  // 若整段被单个 ```...``` 包裹，解包以正确渲染内部 markdown
  const wrapped = result.match(/^```[a-zA-Z0-9_-]*\s*\n?([\s\S]*?)\n?```\s*$/);
  if (wrapped) result = wrapped[1].trim();
  return result
    .split('\n')
    .map((line) => line.replace(/^[ \t]{4,}/, ''))
    .join('\n');
};

/** 判断一个对象是否是 ECharts 配置（包含图表关键字段） */
const isEChartsOption = (obj: any): boolean => {
  if (!obj || typeof obj !== 'object') return false;
  return !!(obj.series || obj.xAxis || obj.yAxis || obj.radar || obj.geo);
};

/**
 * 从文本中提取最外层 JSON 对象。
 * 用栈方式匹配第一个 { 到对应的结尾 }，兼容 JSON 内嵌套的大括号。
 */
const extractJson = (text: string): { jsonStr: string; before: string; after: string } | null => {
  const start = text.indexOf('{');
  if (start === -1) return null;

  let depth = 0;
  let inString = false;
  let escape = false;

  for (let i = start; i < text.length; i++) {
    const ch = text[i];

    if (escape) { escape = false; continue; }
    if (ch === '\\' && inString) { escape = true; continue; }
    if (ch === '"') { inString = !inString; continue; }
    if (inString) continue;

    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        return {
          jsonStr: text.slice(start, i + 1),
          before: text.slice(0, start).trim(),
          after: text.slice(i + 1).trim(),
        };
      }
    }
  }
  return null;
};

// 解析内容中的 ECharts 配置，并返回前后分段的 Markdown 文本
const parseContent = (
  content: string,
): { markdownBefore: string; markdownAfter: string; chartOption: any | null } => {
  if (!content) return { markdownBefore: '', markdownAfter: '', chartOption: null };
  
  // 1. 优先从代码块中提取（```echarts / ```json / ``` 等）
  const blockMatch = content.match(/```[a-zA-Z0-9_-]*\s*([\s\S]*?)```/);
  if (blockMatch) {
    const inner = blockMatch[1].trim();
    try {
      const parsed = JSON.parse(inner);
      if (isEChartsOption(parsed)) {
        const before = content.slice(0, content.indexOf(blockMatch[0])).trim();
        const after = content.slice(content.indexOf(blockMatch[0]) + blockMatch[0].length).trim();
        return {
          chartOption: parsed,
          markdownBefore: before,
          markdownAfter: after,
        };
      }
    } catch (_) {}
  }

  // 2. 从文本中找到第一个完整的 JSON 大括号对象
  const extracted = extractJson(content);
  if (extracted) {
    try {
      const parsed = JSON.parse(extracted.jsonStr);
      if (isEChartsOption(parsed)) {
        return {
          chartOption: parsed,
          markdownBefore: extracted.before,
          markdownAfter: extracted.after,
        };
      }
    } catch (_) {}
  }

  // 3. 流式输出中：若内容包含 { 但 JSON 未完整，不展示原始 JSON 文本，只展示 { 之前的文字
  const firstBrace = content.indexOf('{');
  if (firstBrace !== -1) {
    const beforeBrace = content.slice(0, firstBrace).trim();
    // 若 { 前有 ``` 代码块开头，一并隐藏，避免显示 ```json 等
    const codeBlockStart = beforeBrace.search(/\n?```[a-zA-Z0-9_-]*\s*$/);
    const safeBefore = codeBlockStart >= 0
      ? beforeBrace.slice(0, codeBlockStart).trim()
      : beforeBrace;
    return { markdownBefore: safeBefore, markdownAfter: '', chartOption: null };
  }

  return { markdownBefore: content, markdownAfter: '', chartOption: null };
};

const chartOption = computed(() => parseContent(props.message.content).chartOption);

// 渲染 Markdown 内容（图表前后的两段）
const renderedContentBefore = computed(() => {
  const { markdownBefore } = parseContent(props.message.content);
  if (!markdownBefore) return '';
  return md.render(normalizeMarkdown(markdownBefore));
});

const renderedContentAfter = computed(() => {
  const { markdownAfter } = parseContent(props.message.content);
  if (!markdownAfter) return '';
  return md.render(normalizeMarkdown(markdownAfter));
});

const handleCopy = async () => {
  try {
    await navigator.clipboard.writeText(props.message.content);
    antMessage.success('已复制到剪贴板');
  } catch (error) {
    antMessage.error('复制失败');
  }
};

const handleRegenerate = () => {
  emit('regenerate', props.message);
};

const handleLike = () => {
  liked.value = !liked.value;
  if (liked.value && disliked.value) {
    disliked.value = false;
  }
};

const handleDislike = () => {
  disliked.value = !disliked.value;
  if (disliked.value && liked.value) {
    liked.value = false;
  }
};

const handleReferenceClick = (item: RetrievalItem) => {
  emit('reference-click', item);
};

</script>

<style scoped>
/* 确保所有元素使用相同的盒模型 */
:scope {
  --tw-box-sizing: border-box;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.group:hover .group-hover\:opacity-100 {
  opacity: 1;
}

@keyframes bounce {

  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-0.5rem);
  }
}

.animate-bounce {
  animation: bounce 1s infinite;
}

/* Markdown 样式 - 与半透明设计协调 */
:deep(.markdown-body) {
  font-size: 0.675rem;
  line-height: 1.6;
  color: #f3f4f6;
}

:deep(.markdown-body p) {
  margin: 0.5em 0;
}

:deep(.markdown-body p:first-child) {
  margin-top: 0;
}

:deep(.markdown-body p:last-child) {
  margin-bottom: 0;
}

:deep(.markdown-body h1),
:deep(.markdown-body h2),
:deep(.markdown-body h3),
:deep(.markdown-body h4),
:deep(.markdown-body h5),
:deep(.markdown-body h6) {
  margin-top: 1em;
  margin-bottom: 0.5em;
  font-weight: 600;
  color: #ffffff;
}

:deep(.markdown-body h1) {
  font-size: 1.5em;
}

:deep(.markdown-body h2) {
  font-size: 1.3em;
}

:deep(.markdown-body h3) {
  font-size: 1.1em;
}

:deep(.markdown-body ul),
:deep(.markdown-body ol) {
  margin: 0.5em 0;
  padding-left: 1.5em;
}

:deep(.markdown-body li) {
  margin: 0.25em 0;
}

/* 代码与普通文本一致展示，无区块、背景等区分 */
:deep(.markdown-body code),
:deep(.markdown-body pre),
:deep(.markdown-body pre code) {
  background: transparent;
  padding: 0;
  border-radius: 0;
  border: none;
  font-family: inherit;
  font-size: inherit;
  color: inherit;
  margin: 0;
}

:deep(.markdown-body pre) {
  margin: 0.5em 0;
  overflow: visible;
  white-space: pre-wrap;
  word-break: break-word;
}

:deep(.markdown-body blockquote) {
  border-left: 3px solid #4a9eff;
  padding-left: 1em;
  margin: 0.5em 0;
  color: #d1d5db;
}

:deep(.markdown-body a) {
  color: #60a5fa;
  text-decoration: none;
}

:deep(.markdown-body a:hover) {
  text-decoration: underline;
}

:deep(.markdown-body table) {
  border-collapse: collapse;
  width: 100%;
  margin: 0.5em 0;
}

:deep(.markdown-body th),
:deep(.markdown-body td) {
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0.5em;
  text-align: left;
}

:deep(.markdown-body th) {
  background: rgba(255, 255, 255, 0.05);
  font-weight: 600;
}

:deep(.markdown-body hr) {
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin: 1em 0;
}

:deep(.markdown-body strong) {
  font-weight: 600;
}

:deep(.markdown-body em) {
  font-style: italic;
}

/* 响应式调整 */
@media (min-width: 1920px) {
  :deep(.markdown-body) {
    font-size: 1rem;
    line-height: 1.7;
  }
  
  :deep(.markdown-body h1) {
    font-size: 1.6em;
  }
  
  :deep(.markdown-body h2) {
    font-size: 1.4em;
  }
  
  :deep(.markdown-body h3) {
    font-size: 1.2em;
  }
}

@media (min-width: 3840px) {
  :deep(.markdown-body) {
    font-size: 1.125rem;
    line-height: 1.8;
  }
  
  :deep(.markdown-body h1) {
    font-size: 1.8em;
  }
  
  :deep(.markdown-body h2) {
    font-size: 1.6em;
  }
  
  :deep(.markdown-body h3) {
    font-size: 1.4em;
  }
}
</style>
