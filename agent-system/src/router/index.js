import { createRouter, createWebHashHistory } from 'vue-router'
import ChatView from '../views/ChatView.vue'
import SettingsView from '../views/SettingsView.vue'

const routes = [
  { path: '/', name: 'chat', component: ChatView },
  { path: '/c/:id', name: 'chat-conversation', component: ChatView, props: true },
  {
    path: '/settings',
    name: 'settings',
    component: SettingsView,
    children: [
      { path: '', redirect: '/settings/system-prompt' },
      { path: 'system-prompt', name: 'settings-system-prompt', component: () => import('../components/settings/SystemPromptPanel.vue') },
      { path: 'skills',        name: 'settings-skills',        component: () => import('../components/settings/SkillsPanel.vue') },
      { path: 'hooks',         name: 'settings-hooks',         component: () => import('../components/settings/HooksPanel.vue') },
      { path: 'mcp',           name: 'settings-mcp',           component: () => import('../components/settings/McpPanel.vue') }
    ]
  }
]

export default createRouter({
  history: createWebHashHistory(),
  routes
})
