<script setup>
defineProps({
  steps: { type: Array, required: true }
})
</script>

<template>
  <div class="reasoning">
    <div class="reasoning-head">
      <span class="dot" />
      <span class="label">Reasoning Steps</span>
    </div>
    <ol class="steps">
      <li v-for="s in steps" :key="s.n">
        <span class="num">{{ s.n }}.</span>
        <div class="step-body">
          <div class="step-title">{{ s.title }}</div>
          <div class="step-text">{{ s.body }}</div>
        </div>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.reasoning {
  background: var(--bg-elev-2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 12px 14px;
  margin-bottom: 12px;
}
.reasoning-head {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 10px;
}
.dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px rgba(123,140,255,0.15);
}
.steps {
  list-style: none;
  margin: 0; padding: 0;
  display: flex; flex-direction: column; gap: 10px;
}
.steps li {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}
.num {
  flex-shrink: 0;
  font-weight: 600;
  color: var(--accent);
  min-width: 18px;
}
.step-title { font-weight: 600; }
.step-text  { color: var(--text-muted); margin-top: 2px; }
</style>
