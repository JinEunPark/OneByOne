<template>
  <component :is="layoutComponent">
    <RouterView />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { RouterView, useRoute } from 'vue-router';
import DefaultLayout from '@/layouts/DefaultLayout.vue';
import PlainLayout from '@/layouts/PlainLayout.vue';

const route = useRoute();
const layoutComponent = computed(() => (route.meta.layout === 'plain' ? PlainLayout : DefaultLayout));
</script>
