<template>
  <article class="designer-card">
    <div class="designer-card__head">
      <div class="avatar">
        <img v-if="designer.avatar" :src="designer.avatar" :alt="designer.name" />
        <span v-else>{{ designer.name.charAt(0) }}</span>
      </div>
      <div>
        <h3>{{ designer.name }}</h3>
        <p v-if="designer.school">{{ designer.school }}</p>
        <small v-if="designer.bio">{{ designer.bio }}</small>
      </div>
    </div>

    <RouterLink :to="`/designer/${designer.id}`" class="profile-link">View Profile</RouterLink>
  </article>
</template>

<script setup lang="ts">
import type { Designer } from '@/types/models';

defineProps<{ designer: Designer }>();
</script>

<style scoped>
.designer-card {
  --designer-gap: 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  padding: 18px;
  display: grid;
  gap: var(--designer-gap);
}

.designer-card__head {
  display: flex;
  gap: 12px;
}

.avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid var(--color-border);
  flex: 0 0 auto;
  background: var(--color-surface-soft);
  display: grid;
  place-items: center;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

h3 {
  margin: 0;
}

p,
small {
  margin: 4px 0 0;
  color: var(--color-text-muted);
}

small {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.profile-link {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 8px 10px;
  text-align: center;
  font-size: 14px;
}
</style>
