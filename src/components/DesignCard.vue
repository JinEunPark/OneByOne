<template>
  <RouterLink :to="`/design/${design.id}`" class="group block">
    <div class="bg-card border border-border rounded-xl overflow-hidden transition-all hover:shadow-lg">
      <div class="aspect-[3/4] bg-muted overflow-hidden">
        <img :src="design.images[0]" :alt="design.title" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
      </div>
      <div class="p-4 space-y-3">
        <div>
          <h3 class="text-base font-medium text-foreground mb-1">{{ design.title }}</h3>
          <p class="text-sm text-muted-foreground">{{ design.category }}</p>
        </div>

        <div class="flex flex-wrap gap-1.5">
          <Chips v-for="tag in design.tags.slice(0, 2)" :key="`${design.id}-${tag}`" variant="tag" :label="tag" />
        </div>

        <div class="flex items-center justify-between pt-2 border-t border-border">
          <span class="text-sm text-muted-foreground">{{ designerName }}</span>
          <div v-if="designerOpen" class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-accent" />
            <span class="text-xs text-muted-foreground">Open</span>
          </div>
        </div>
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { apiClient } from '@/services/api';
import type { Design } from '@/types/models';
import Chips from './Chips.vue';

const props = defineProps<{ design: Design }>();
const designerName = ref('');
const designerOpen = ref(false);

onMounted(async () => {
  const designer = await apiClient.getDesignerById(props.design.designerId);
  designerName.value = designer?.name || '';
  designerOpen.value = !!designer?.availabilityStatus;
});
</script>
