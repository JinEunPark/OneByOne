<template>
  <div v-if="hasError" class="fallback-wrap">
    <div class="fallback-content">
      <img :src="ERROR_IMG_SRC" alt="Error loading image" :data-original-url="src" />
    </div>
  </div>

  <img v-else :src="src" :alt="alt" @error="hasError = true" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps<{ src: string; alt?: string }>();

const hasError = ref(false);
const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';
</script>

<style scoped>
.fallback-wrap {
  display: inline-block;
  background: var(--color-surface-soft);
  text-align: center;
  vertical-align: middle;
}

.fallback-content {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}
</style>
