<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'
import Icon from '../components/Icon.vue'

const route = useRoute()

const sections = [
  { name: 'settings-system-prompt', label: 'System Prompt', icon: 'list' },
  { name: 'settings-skills',        label: 'Skills',        icon: 'bolt' },
  { name: 'settings-hooks',         label: 'Hooks',         icon: 'history' },
  { name: 'settings-mcp',           label: 'MCP Servers',   icon: 'sparkle' }
]
</script>

<template>
  <section class="settings">
    <header class="settings-header">
      <h1>Settings</h1>
      <p class="muted">Configure the agent's behavior, tools, and integrations.</p>
    </header>

    <div class="settings-body">
      <nav class="settings-nav">
        <RouterLink
          v-for="s in sections"
          :key="s.name"
          :to="{ name: s.name }"
          class="nav-item"
          :class="{ active: route.name === s.name }"
        >
          <Icon :name="s.icon" :size="16" />
          <span>{{ s.label }}</span>
        </RouterLink>
      </nav>

      <div class="settings-panel">
        <RouterView />
      </div>
    </div>
  </section>
</template>

<style scoped>
.settings {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--bg);
  min-width: 0;
}
.settings-header {
  padding: 22px 28px 16px;
  border-bottom: 1px solid var(--border);
}
.settings-header h1 { margin: 0 0 4px; font-size: 20px; font-weight: 600; }
.muted { margin: 0; color: var(--text-muted); font-size: 13px; }

.settings-body {
  flex: 1;
  display: flex;
  min-height: 0;
}
.settings-nav {
  width: 220px;
  flex-shrink: 0;
  padding: 16px 12px;
  border-right: 1px solid var(--border);
  background: var(--bg-elev);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: var(--radius);
  color: var(--text-muted);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  transition: background 0.12s, color 0.12s;
}
.nav-item:hover { background: var(--bg-hover); color: var(--text); }
.nav-item.active {
  background: rgba(123,140,255,0.10);
  color: var(--accent);
}

.settings-panel {
  flex: 1;
  min-width: 0;
  overflow-y: auto;
  padding: 24px 28px;
}
</style>
