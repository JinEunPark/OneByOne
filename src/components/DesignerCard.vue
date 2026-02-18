<template>
  <div class="bg-card border border-border rounded-xl p-6">
    <div class="flex items-start gap-4">
      <div class="w-16 h-16 rounded-full bg-muted overflow-hidden flex-shrink-0">
        <img v-if="designer.avatar" :src="designer.avatar" :alt="designer.name" class="w-full h-full object-cover" />
        <div v-else class="w-full h-full flex items-center justify-center text-2xl text-muted-foreground">{{ designer.name.charAt(0) }}</div>
      </div>

      <div class="flex-1 min-w-0">
        <h3 class="font-medium text-foreground mb-1">{{ designer.name }}</h3>
        <p v-if="designer.school" class="text-sm text-muted-foreground mb-2">{{ designer.school }}</p>
        <p v-if="designer.bio" class="text-sm text-foreground/80 line-clamp-2">{{ designer.bio }}</p>
      </div>
    </div>

    <RouterLink :to="`/designer/${designer.id}`" class="mt-4 w-full inline-block text-center px-4 py-2 text-sm border border-border rounded-lg hover:bg-secondary">
      View Profile
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import type { Designer } from '@/types/models';

defineProps<{ designer: Designer }>();
</script>
