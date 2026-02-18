<template>
  <main class="discover shell">
    <header>
      <h1>Discover Designs</h1>
      <p>Portfolios, not products.</p>
    </header>

    <div class="layout">
      <aside class="filters" :class="showFilters ? 'open' : ''">
        <div class="filters__inner">
          <div class="filters__head">
            <h2>Filters</h2>
            <button class="reset-btn" @click="resetFilters">Reset</button>
          </div>

          <div class="filters__fields">
            <label class="field field--full"><span>Search</span><input v-model="filters.search" placeholder="Search designs..." /></label>
            <label class="field"><span>Category</span><select v-model="filters.category"><option value="all">All categories</option><option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option></select></label>
            <label class="field"><span>Style</span><select v-model="filters.styleTag"><option value="all">All styles</option><option v-for="tag in styleTags" :key="tag" :value="tag">{{ tag }}</option></select></label>
            <label class="field field--full"><span>Output Purpose</span><select v-model="filters.outputPurpose"><option value="all">All purposes</option><option v-for="purpose in outputPurposes" :key="purpose" :value="purpose">{{ purpose }}</option></select></label>
            <label class="check field--full"><input v-model="filters.openOnly" type="checkbox" /><span>Open for Collaboration only</span></label>
          </div>
        </div>
      </aside>

      <section>
        <button class="mobile-filter" @click="showFilters = !showFilters"><FilterIcon class="icon" />Filters</button>

        <div v-if="filteredDesigns.length" class="grid">
          <DesignCard v-for="design in filteredDesigns" :key="design.id" :design="design" :designer-name="designerNames[design.designerId] || 'Unknown'" :designer-available="designerAvailability[design.designerId] || false" />
        </div>

        <div v-else class="empty">
          <XIcon class="icon big" />
          <h3>No designs found</h3>
          <p>Try fewer filters or adjust your search criteria.</p>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue';
import { Filter as FilterIcon, X as XIcon } from 'lucide-vue-next';
import DesignCard from '@/components/DesignCard.vue';
import { useDesigners, useDesigns } from '@/composables/useApi';
import type { Design, Designer } from '@/types/models';

const showFilters = ref(false);
const filters = reactive({ search: '', category: 'all', styleTag: 'all', outputPurpose: 'all', openOnly: false });
const categories = ['Outer', 'Tops', 'Bottoms', 'Dress', 'Set-up', 'Other'];
const styleTags = ['Street', 'Minimal', 'Formal', 'Workwear', 'Genderless'];
const outputPurposes = ['Lookbook', 'Uniform', 'Sample', 'Capsule', 'Collab'];

const designers = ref<Designer[]>([]);
const allDesigns = ref<Design[]>([]);

const designerNames = computed(() => Object.fromEntries(designers.value.map((d) => [d.id, d.name])));
const designerAvailability = computed(() => Object.fromEntries(designers.value.map((d) => [d.id, d.availabilityStatus])));

const loadDesigns = async () => {
  const data = await useDesigns({
    search: filters.search || undefined,
    category: filters.category !== 'all' ? filters.category : undefined,
    styleTag: filters.styleTag !== 'all' ? filters.styleTag : undefined,
    outputPurpose: filters.outputPurpose !== 'all' ? filters.outputPurpose : undefined,
    openOnly: filters.openOnly ? 'true' : undefined
  });
  allDesigns.value = (data || []).filter((d) => d.isPublic);
};

watch(filters, () => void loadDesigns(), { deep: true, immediate: true });
onMounted(async () => {
  designers.value = await useDesigners();
});

const filteredDesigns = computed(() => {
  if (!filters.openOnly) return allDesigns.value;
  return allDesigns.value.filter((d) => designerAvailability.value[d.designerId]);
});

function resetFilters() {
  Object.assign(filters, { search: '', category: 'all', styleTag: 'all', outputPurpose: 'all', openOnly: false });
}
</script>

<style scoped>
.shell {
  width: min(100% - 32px, var(--container));
  margin: 24px auto;
}

h1,
h2,
h3,
p {
  margin: 0;
}

header {
  display: grid;
  gap: 4px;
  margin-bottom: 16px;
}

header p,
.field span,
.empty p {
  color: var(--color-text-muted);
}

.layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 14px;
}

.filters {
  --filter-font: 13px;
  --filter-input-h: 36px;
  --filter-side-pad: 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: linear-gradient(180deg, color-mix(in srgb, var(--color-accent) 4%, white), var(--color-surface));
  padding: 0;
  display: grid;
  gap: 0;
  align-content: start;
  height: fit-content;
  box-shadow: var(--shadow-sm);
}

.filters__inner {
  width: 100%;
  padding: 10px var(--filter-side-pad) 12px;
}

.filters__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 0 8px;
  border-bottom: 1px dashed color-mix(in srgb, var(--color-border) 80%, white);
}

.filters__head h2 {
  font-size: 14px;
  letter-spacing: 0.02em;
}

.reset-btn {
  color: var(--color-accent);
  border: 1px solid color-mix(in srgb, var(--color-accent) 30%, white);
  border-radius: 999px;
  background: color-mix(in srgb, var(--color-accent) 8%, white);
  padding: 5px 10px;
  font-size: 12px;
}

.filters__fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  padding: 0;
}

.field {
  display: grid;
  gap: 5px;
}

.field--full {
  grid-column: 1 / -1;
}

.field span {
  font-size: var(--filter-font);
  font-weight: 600;
  letter-spacing: 0.01em;
}

input,
select {
  width: 100%;
  min-width: 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 7px 10px;
  height: var(--filter-input-h);
  font-size: var(--filter-font);
  background: var(--color-surface);
  outline: none;
}

input:focus,
select:focus {
  border-color: color-mix(in srgb, var(--color-accent) 55%, white);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 18%, white);
}

.check {
  display: flex;
  align-items: center;
  gap: 8px;
}

.check input {
  width: auto;
  height: auto;
  padding: 0;
}

.check span {
  font-size: var(--filter-font);
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.mobile-filter {
  display: none;
  margin-bottom: 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  padding: 8px 10px;
  align-items: center;
  gap: 6px;
}

.icon {
  width: 14px;
  height: 14px;
}

.big {
  width: 20px;
  height: 20px;
}

.empty {
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  padding: 28px;
  text-align: center;
  display: grid;
  justify-items: center;
  gap: 8px;
}

@media (max-width: 980px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .mobile-filter {
    display: inline-flex;
  }

  .filters {
    display: none;
  }

  .filters.open {
    display: grid;
  }

  .filters__fields {
    grid-template-columns: 1fr;
  }

  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
