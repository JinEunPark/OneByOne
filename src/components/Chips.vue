<template>
  <span v-if="variant === 'tag'" class="inline-block px-3 py-1 text-xs rounded-full bg-secondary text-foreground border border-border">
    {{ label }}
  </span>
  <span v-else class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full bg-accent text-accent-foreground">
    <span class="w-1.5 h-1.5 rounded-full bg-accent-foreground" />
    Open for Collaboration
  </span>
</template>

<script setup lang="ts">
defineProps<{
  variant: 'tag' | 'collaboration';
  label?: string;
}>();
</script>
