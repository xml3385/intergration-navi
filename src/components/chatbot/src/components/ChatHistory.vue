<template>
  <div class="chat-history">
    <!-- 表头 -->
    <div class="chat-history-header">
      <div class="header-content">
        <img src="/src/assets/images/history.png" class="header-icon" alt="" />
        <span class="header-title">历史对话</span>
      </div>
      <div class="header-icons">
        <button class="icon-btn" :title="isCollapsed ? '展开' : '收起'" @click="toggleCollapse">
          <PanelLeft :size="20" />
        </button>
      </div>
    </div>

    <!-- 列表区域 -->
    <div class="chat-history-list">
      <template v-if="groupedHistories.length > 0">
        <div v-for="group in groupedHistories" :key="group.date" class="history-group">
          <!-- 日期表头 -->
          <div class="group-header">
            <span class="group-date">{{ group.date }}</span>
          </div>
          <!-- 对话项 -->
          <div class="group-items">
            <div
              v-for="item in group.items"
              :key="item.id"
              class="history-item"
              @click="selectHistory(item)"
            >
              <div class="item-text">{{ item.title }}</div>
            </div>
          </div>
        </div>
      </template>
      <template v-else>
        <div class="chat-history-empty">
          <p>暂无对话历史</p>
        </div>
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { PanelLeft } from 'lucide-vue-next';

interface HistoryItem {
  id: string;
  title: string;
  date: string;
  [key: string]: any;
}

interface HistoryGroup {
  date: string;
  items: HistoryItem[];
}

interface Props {
  groupedHistories?: HistoryGroup[];
}

withDefaults(defineProps<Props>(), {
  groupedHistories: () => [],
});

const emit = defineEmits<{
  (e: 'collapse'): void;
  (e: 'select', item: HistoryItem): void;
}>();

const isCollapsed = ref(false);

const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value;
  emit('collapse');
};

const selectHistory = (item: HistoryItem) => {
  emit('select', item);
};
</script>

<style scoped lang="less">
.chat-history {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #ffffff;
}

.chat-history-header {
  flex-shrink: 0;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  .header-content {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .header-icon {
    width: 32px;
    height: 32px;
    object-fit: contain;
  }

  .header-title {
    font-family: PingFang SC, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
    color: rgba(0, 0, 0, 0.85);
  }

  .header-icons {
    flex-shrink: 0;
    display: flex;
    gap: 8px;

    .icon-btn {
      width: 32px;
      height: 32px;
      padding: 0;
      border: none;
      background: transparent;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(0, 0, 0, 0.65);
      border-radius: 4px;
      transition: all 0.2s;

      &:hover {
        background: rgba(0, 0, 0, 0.05);
        color: rgba(0, 0, 0, 0.85);
      }

      svg {
        width: 20px;
        height: 20px;
      }
    }
  }
}

.chat-history-list {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.15);
    border-radius: 2px;

    &:hover {
      background: rgba(0, 0, 0, 0.25);
    }
  }
}

.chat-history-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;

  p {
    margin: 0;
    font-size: 13px;
    color: rgba(0, 0, 0, 0.45);
  }
}

.history-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.group-header {
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}

.group-date {
  font-family: PingFang SC, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 12px;
  font-weight: 600;
  line-height: 20px;
  color: rgba(0, 0, 0, 0.65);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.group-items {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.history-item {
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  background: transparent;
  border: 1px solid transparent;

  &:hover {
    background: rgba(0, 0, 0, 0.04);
    border-color: rgba(0, 0, 0, 0.08);
  }

  &:active {
    background: rgba(0, 0, 0, 0.08);
  }
}

.item-text {
  /* 自动布局子元素 */
  position: static;
  left: 0;
  top: 0;
  width: auto;
  height: 22px;
  opacity: 1;

  /* Body/Medium */
  font-family: PingFang SC, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 14px;
  font-weight: normal;
  line-height: 22px;
  letter-spacing: 0;

  /* Text&Icon/Font Gy1 90%-primary */
  color: rgba(0, 0, 0, 0.9);

  z-index: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
