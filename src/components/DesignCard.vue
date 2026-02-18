<template>
  <RouterLink :to="`/design/${design.id}`" class="card-link">
    <article class="card">
      <img :src="design.images[0]" :alt="design.title" class="card__image" />
      <div class="card__body">
        <header>
          <h3>{{ design.title }}</h3>
          <p>{{ design.category }}</p>
        </header>

        <div class="card__tags">
          <TagChip v-for="(tag, index) in design.tags.slice(0, 2)" :key="index" :label="tag" />
        </div>

        <footer class="card__footer">
          <span>{{ designerName }}</span>
          <span v-if="designerAvailable" class="state">Open</span>
        </footer>
      </div>
    </article>
  </RouterLink>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import TagChip from '@/components/TagChip.vue';
import type { Design } from '@/types/models';

defineProps<{ design: Design; designerName?: string; designerAvailable?: boolean }>();
</script>

<style scoped>
.card-link {
  display: block;
}

.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.card__image {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  display: block;
}

.card__body {
  padding: 14px;
  display: grid;
  gap: 12px;
}

h3 {
  margin: 0;
  font-size: 15px;
}

p {
  margin: 6px 0 0;
  color: var(--color-text-muted);
  font-size: 13px;
}

.card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.card__footer {
  border-top: 1px solid var(--color-border);
  padding-top: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: var(--color-text-muted);
}

.state {
  color: var(--color-accent);
  font-weight: 600;
}
</style>
