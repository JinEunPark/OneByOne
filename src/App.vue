<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useSession } from '@/composables/useSession';

const { hydrateSession } = useSession();

onMounted(() => {
  void hydrateSession();
});
</script>
