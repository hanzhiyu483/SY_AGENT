<script setup>
/**
 * Three pulsing dots shown inside an assistant message while
 * the model is in the "thinking" state (before the first chunk
 * of streamed content arrives). Pure CSS animation — no JS.
 */
</script>

<template>
  <div class="thinking" role="status" aria-label="AI is thinking">
    <span class="dot" />
    <span class="dot" />
    <span class="dot" />
    <span class="thinking-label">Thinking…</span>
  </div>
</template>

<style scoped>
.thinking {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 0;
  color: var(--text-muted);
  font-size: 13px;
}
.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  animation: bounce 1.2s infinite ease-in-out;
  opacity: 0.4;
}
.dot:nth-child(1) { animation-delay: 0s; }
.dot:nth-child(2) { animation-delay: 0.15s; }
.dot:nth-child(3) { animation-delay: 0.3s; }

.thinking-label {
  margin-left: 4px;
  font-size: 12px;
  color: var(--text-dim);
}

@keyframes bounce {
  0%, 80%, 100% { transform: translateY(0);   opacity: 0.35; }
  40%           { transform: translateY(-4px); opacity: 1;   }
}
</style>
