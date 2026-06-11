import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

const THEME_KEY = 'sy-agent.theme'

export const useUiStore = defineStore('ui', () => {
  const theme = ref(localStorage.getItem(THEME_KEY) || 'dark')
  const sidebarCollapsed = ref(false)

  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t)
  }
  applyTheme(theme.value)
  watch(theme, (t) => {
    localStorage.setItem(THEME_KEY, t)
    applyTheme(t)
  })

  function toggleTheme() { theme.value = theme.value === 'dark' ? 'light' : 'dark' }
  function toggleSidebar() { sidebarCollapsed.value = !sidebarCollapsed.value }

  return { theme, sidebarCollapsed, toggleTheme, toggleSidebar }
})
