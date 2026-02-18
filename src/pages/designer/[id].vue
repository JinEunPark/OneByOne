<template>
  <main class="shell profile-page">
    <RouterLink to="/discover" class="back">Back to Discover</RouterLink>

    <section v-if="!designer" class="empty">
      <h1>Designer not found</h1>
      <RouterLink to="/discover">Back to Discover</RouterLink>
    </section>

    <template v-else>
      <section class="hero">
        <div class="avatar"><img v-if="designer.avatar" :src="designer.avatar" :alt="designer.name" /><span v-else>{{ designer.name.charAt(0) }}</span></div>
        <div>
          <h1>{{ designer.name }}</h1>
          <p v-if="designer.school">{{ designer.school }}</p>
          <small v-if="designer.bio">{{ designer.bio }}</small>
          <CollaborationBadge v-if="designer.availabilityStatus" />
        </div>
      </section>

      <section>
        <h2>Collaboration Availability</h2>
        <AvailabilityCard :designer="designer" :editable="false" />
      </section>

      <section v-if="authStore.isCompany" class="guide">
        <h3>What to include in your brief</h3>
        <ul>
          <li>Reference link to your project or inspiration</li>
          <li>Specific deliverable type (uniform, lookbook, etc.)</li>
          <li>Deadline or estimated timeline</li>
        </ul>
      </section>

      <section>
        <h2>Designs by {{ designer.name }}</h2>
        <div v-if="designs.length" class="grid">
          <DesignCard v-for="design in designs" :key="design.id" :design="design" :designer-name="designer.name" :designer-available="designer.availabilityStatus" />
        </div>
        <p v-else class="muted">No public designs yet</p>
      </section>
    </template>
  </main>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useDesignerProfile, useDesigns } from '@/composables/useApi';
import DesignCard from '@/components/DesignCard.vue';
import CollaborationBadge from '@/components/CollaborationBadge.vue';
import AvailabilityCard from '@/components/AvailabilityCard.vue';
import type { Design, Designer } from '@/types/models';

const route = useRoute();
const authStore = useAuthStore();

const designer = ref<Designer | null>(null);
const designs = ref<Design[]>([]);

watch(
  () => route.params.id,
  async (id) => {
    if (typeof id !== 'string') return;
    designer.value = await useDesignerProfile(id);
    const designData = await useDesigns({ designerId: id });
    designs.value = (designData || []).filter((d) => d.isPublic);
  },
  { immediate: true }
);
</script>

<style scoped>
.shell {
  width: min(100% - 32px, var(--container));
  margin: 24px auto;
  display: grid;
  gap: 14px;
}

h1,
h2,
h3,
p,
small,
ul {
  margin: 0;
}

.back,
small,
p,
li,
.muted {
  color: var(--color-text-muted);
}

.hero,
section {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  padding: 12px;
}

.hero {
  display: flex;
  gap: 12px;
}

.avatar {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid var(--color-border);
  display: grid;
  place-items: center;
  background: var(--color-surface-soft);
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

ul {
  padding-left: 18px;
  display: grid;
  gap: 6px;
}

.grid {
  margin-top: 10px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.empty {
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  padding: 16px;
  display: grid;
  gap: 8px;
}

@media (max-width: 980px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
