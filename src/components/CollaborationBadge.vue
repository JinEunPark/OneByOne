<template>
  <span class="badge"><i />Open for Collaboration</span>
</template>

<style scoped>
.badge {
  --badge-bg: color-mix(in srgb, var(--color-accent) 12%, white);
  --badge-text: var(--color-accent);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border-radius: 999px;
  background: var(--badge-bg);
  color: var(--badge-text);
  font-size: 12px;
  font-weight: 600;
}

i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--badge-text);
}
</style>
