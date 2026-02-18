<template>
  <div class="min-h-screen bg-background">
    <AppHeader />

    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="mb-12">
        <h1 class="text-3xl md:text-4xl font-medium mb-3">Discover Designs</h1>
        <p class="text-muted-foreground">Portfolios, not products.</p>
      </div>

      <div class="flex flex-col lg:flex-row gap-8">
        <aside class="lg:w-64 flex-shrink-0">
          <div class="bg-card border border-border rounded-xl p-6 sticky top-20 space-y-4">
            <h2 class="font-medium">Filters</h2>
            <input v-model="filters.search" type="text" placeholder="Search designs..." class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-sm" />
            <select v-model="filters.category" class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-sm">
              <option value="all">All categories</option>
              <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
            </select>
            <select v-model="filters.styleTag" class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-sm">
              <option value="all">All styles</option>
              <option v-for="item in styleTags" :key="item" :value="item">{{ item }}</option>
            </select>
            <select v-model="filters.outputPurpose" class="w-full px-3 py-2 border border-border rounded-lg bg-input-background text-sm">
              <option value="all">All purposes</option>
              <option v-for="item in outputPurposes" :key="item" :value="item">{{ item }}</option>
            </select>
            <label class="flex items-center gap-3">
              <input v-model="filters.openOnly" type="checkbox" class="w-4 h-4" />
              <span class="text-sm">Open for Collaboration only</span>
            </label>
            <button class="w-full px-4 py-2 border border-border rounded-lg" @click="resetFilters">Reset</button>
          </div>
        </aside>

        <div class="flex-1">
          <div v-if="designs.length" class="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            <DesignCard v-for="design in designs" :key="design.id" :design="design" />
          </div>
          <div v-else class="text-center py-20">
            <h3 class="text-lg font-medium mb-2">No designs found</h3>
            <p class="text-muted-foreground mb-6">Try fewer filters or adjust your search criteria.</p>
          </div>
        </div>
      </div>
    </div>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import DesignCard from '@/components/DesignCard.vue';
import { apiClient } from '@/services/api';
import type { Design, DesignFilters } from '@/types/models';

const categories = ['Outer', 'Tops', 'Bottoms', 'Dress', 'Set-up', 'Other'];
const styleTags = ['Street', 'Minimal', 'Formal', 'Workwear', 'Genderless'];
const outputPurposes = ['Lookbook', 'Uniform', 'Sample', 'Capsule', 'Collab'];

const filters = reactive<DesignFilters>({
  search: '',
  category: 'all',
  styleTag: 'all',
  outputPurpose: 'all',
  openOnly: false
});

const designs = ref<Design[]>([]);

watch(
  () => ({ ...filters }),
  async () => {
    designs.value = await apiClient.getDesigns(filters);
  },
  { deep: true, immediate: true }
);

function resetFilters() {
  filters.search = '';
  filters.category = 'all';
  filters.styleTag = 'all';
  filters.outputPurpose = 'all';
  filters.openOnly = false;
}
</script>
