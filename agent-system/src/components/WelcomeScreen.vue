<script setup>
defineProps({
  title: { type: String, required: true }
})

const suggestions = [
  { icon: 'sparkle', label: 'Explain a concept',        text: 'Explain quantum entanglement in simple terms.' },
  { icon: 'list',    label: 'Summarize a topic',         text: 'Summarize the current state of AI agent research.' },
  { icon: 'bolt',    label: 'Brainstorm ideas',          text: 'Give me 5 product names for a focus timer app.' },
  { icon: 'history', label: 'Plan a workflow',           text: 'Plan a 7-day launch checklist for a small SaaS.' }
]
</script>

<template>
  <div class="welcome">
    <div class="welcome-mark">
      <div class="logo-mark"><span>SY</span></div>
    </div>
    <h2>How can I help you today, {{ title }}?</h2>
    <p class="sub">Pick a starter prompt or just type your question below.</p>

    <div class="suggest-grid">
      <button v-for="(s, i) in suggestions" :key="i" class="suggest">
        <span class="s-icon">
          <Icon :name="s.icon" :size="16" />
        </span>
        <span class="s-text">{{ s.text }}</span>
      </button>
    </div>
  </div>
</template>

<script>
import Icon from './Icon.vue'
export default { components: { Icon } }
</script>

<style scoped>
.welcome {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 60px 24px 40px;
  max-width: 720px;
  margin: 0 auto;
}
.welcome-mark { margin-bottom: 16px; }
.logo-mark {
  width: 56px; height: 56px;
  border-radius: 16px;
  background: var(--accent-gradient);
  display: flex; align-items: center; justify-content: center;
  color: #fff;
  font-weight: 700; font-size: 18px;
  box-shadow: 0 6px 24px rgba(123,140,255,0.35);
}
h2 { margin: 0 0 6px; font-weight: 600; font-size: 22px; }
.sub { margin: 0 0 28px; color: var(--text-muted); }

.suggest-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  width: 100%;
}
.suggest {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  text-align: left;
  padding: 12px 14px;
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text);
  transition: background 0.12s, border-color 0.12s, transform 0.05s;
}
.suggest:hover { background: var(--bg-hover); border-color: var(--border-strong); }
.s-icon {
  width: 28px; height: 28px;
  border-radius: 8px;
  background: rgba(123,140,255,0.12);
  color: var(--accent);
  display: inline-flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.s-text { font-size: 13px; line-height: 1.4; }
</style>
