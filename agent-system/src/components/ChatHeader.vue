<script setup>
import { ref, watch } from 'vue'
import { useChatStore } from '../stores/chat'
import { useUiStore } from '../stores/ui'
import Icon from './Icon.vue'

const chat = useChatStore()
const ui = useUiStore()

const editing = ref(false)
const draft = ref('')

function startEdit() {
  draft.value = chat.current?.title || ''
  editing.value = true
}
function commit() {
  if (chat.current) chat.renameConversation(chat.current.id, draft.value.trim())
  editing.value = false
}
function cancel() { editing.value = false }

watch(() => chat.currentId, () => { editing.value = false })
</script>

<template>
  <header class="chat-header">
    <div class="title-row">
      <div class="title-wrap">
        <template v-if="editing">
          <input
            v-model="draft"
            class="title-input"
            autofocus
            @blur="commit"
            @keydown.enter="commit"
            @keydown.esc="cancel"
          />
        </template>
        <template v-else>
          <h1 class="title">{{ chat.current?.title || 'New Chat' }}</h1>
          <button class="icon-btn edit-btn" @click="startEdit" title="Rename">
            <Icon name="edit" :size="14" />
          </button>
        </template>
      </div>
      <div class="actions">
        <button class="icon-btn" @click="ui.toggleTheme()" :title="ui.theme === 'dark' ? 'Switch to light' : 'Switch to dark'">
          <Icon :name="ui.theme === 'dark' ? 'sun' : 'moon'" :size="16" />
        </button>
        <button class="icon-btn" title="Fullscreen">
          <Icon name="expand" :size="16" />
        </button>
        <button class="icon-btn" title="More">
          <Icon name="more" :size="16" />
        </button>
      </div>
    </div>

    <div class="toolbar">
      <button class="new-tab">
        <Icon name="plus" :size="14" />
        <span>New tab</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.chat-header {
  padding: 18px 28px 12px;
  border-bottom: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 14px;
  background: var(--bg);
}
.title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.title-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.title-input {
  background: var(--bg-elev-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 4px 8px;
  font-size: 18px;
  font-weight: 600;
  outline: none;
  min-width: 280px;
  color: var(--text);
}
.edit-btn { width: 28px; height: 28px; }

.actions { display: flex; align-items: center; gap: 2px; }

.toolbar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
}

.new-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: var(--radius);
  background: var(--bg-elev-2);
  border: 1px solid var(--border);
  color: var(--text);
  font-size: 12px;
  font-weight: 500;
  transition: background 0.12s, border-color 0.12s;
}
.new-tab:hover { background: var(--bg-hover); border-color: var(--border-strong); }
</style>
