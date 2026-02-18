<template>
  <span class="chip">{{ label }}</span>
</template>

<script setup lang="ts">
defineProps<{ label: string }>();
</script>

<style scoped>
.chip {
  --chip-bg: var(--color-surface-soft);
  --chip-border: var(--color-border);
  display: inline-block;
  padding: 5px 10px;
  border: 1px solid var(--chip-border);
  border-radius: 999px;
  background: var(--chip-bg);
  font-size: 12px;
}
</style>
