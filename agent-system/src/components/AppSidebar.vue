<script setup>
import { computed, ref } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import { useChatStore } from '../stores/chat'
import Icon from './Icon.vue'

const chat = useChatStore()
const router = useRouter()
const route = useRoute()
const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return chat.conversations
  return chat.conversations.filter(c => c.title.toLowerCase().includes(q))
})

function newChat() {
  const id = chat.createConversation()
  router.push({ name: 'chat-conversation', params: { id } })
}
</script>

<template>
  <aside class="sidebar">
    <!-- Brand -->
    <div class="brand">
      <div class="logo-mark">
        <span>SY</span>
      </div>
      <div class="brand-name">
        SY Agent
        <span class="pro-badge">Pro</span>
      </div>
    </div>

    <!-- New chat -->
    <button class="new-chat-btn" @click="newChat">
      <Icon name="plus" :size="16" />
      <span>New Chat</span>
    </button>

    <!-- History -->
    <div class="history">
      <div class="history-head">
        <span class="section-title" style="margin: 0;">Chat History</span>
        <button class="icon-btn" title="Search history" style="width:26px;height:26px;">
          <Icon name="search" :size="14" />
        </button>
      </div>

      <div class="search-row">
        <Icon name="search" :size="14" />
        <input v-model="query" placeholder="Search…" />
      </div>

      <ul v-if="filtered.length" class="history-list">
        <li
          v-for="c in filtered"
          :key="c.id"
          :class="['history-item', { active: chat.currentId === c.id }]"
          @click="chat.select(c.id); router.push({ name: 'chat-conversation', params: { id: c.id } })"
        >
          <div class="hi-title">{{ c.title }}</div>
          <div class="hi-meta">
            <span class="hi-time">{{ c.updatedAt }}</span>
          </div>
        </li>
      </ul>
      <div v-else class="history-empty">
        <Icon name="history" :size="20" />
        <span>No chats yet</span>
        <span class="hint">Click <b>+ New Chat</b> to start.</span>
      </div>
    </div>

    <!-- Settings -->
    <RouterLink to="/settings" class="settings-link" :class="{ active: route.path.startsWith('/settings') }">
      <Icon name="settings" :size="16" />
      <span>Settings</span>
    </RouterLink>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 260px;
  flex-shrink: 0;
  background: var(--bg-elev);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 14px 12px;
  gap: 12px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 6px 4px;
}
.logo-mark {
  width: 30px; height: 30px;
  border-radius: 8px;
  background: var(--accent-gradient);
  display: flex; align-items: center; justify-content: center;
  color: #fff;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 0.04em;
  box-shadow: var(--shadow-sm);
}
.brand-name {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  font-size: 15px;
}
.pro-badge {
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--accent-gradient);
  color: #fff;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.new-chat-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 11px 14px;
  background: var(--accent-gradient);
  color: #fff;
  font-weight: 600;
  border-radius: var(--radius);
  transition: filter 0.15s, transform 0.05s;
}
.new-chat-btn:hover { filter: brightness(1.06); }
.new-chat-btn:active { transform: translateY(1px); }

.history {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow: hidden;
}
.history-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4px;
}
.search-row {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--bg-elev-2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 6px 10px;
  color: var(--text-muted);
}
.search-row input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  font-size: 13px;
  color: var(--text);
}
.search-row input::placeholder { color: var(--text-dim); }

.history-list {
  list-style: none;
  margin: 0;
  padding: 0 0 4px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.history-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 20px 12px;
  text-align: center;
  color: var(--text-dim);
  font-size: 12px;
  border: 1px dashed var(--border);
  border-radius: var(--radius);
  background: transparent;
}
.history-empty span:first-of-type { color: var(--text-muted); font-weight: 500; font-size: 13px; }
.history-empty .hint { color: var(--text-dim); font-size: 11px; }
.history-item {
  padding: 8px 10px;
  border-radius: var(--radius);
  cursor: pointer;
  transition: background 0.12s;
  border: 1px solid transparent;
}
.history-item:hover { background: var(--bg-hover); }
.history-item.active {
  background: rgba(123, 140, 255, 0.10);
  border-color: rgba(123, 140, 255, 0.25);
}
.hi-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.hi-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 2px;
}
.hi-time {
  font-size: 11px;
  color: var(--text-dim);
}

.settings-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius);
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 500;
  transition: background 0.12s, color 0.12s;
}
.settings-link:hover { background: var(--bg-hover); color: var(--text); }
.settings-link.active { background: var(--bg-hover); color: var(--text); }
</style>
