<template>
  <main class="home">
    <section class="hero shell">
      <h1>Not a store.<br />A portfolio-to-collaboration platform.</h1>
      <p>Explore university fashion designers' works and send a brief to start collaboration—no prices, no checkout.</p>
      <div class="hero__actions">
        <RouterLink to="/discover" class="btn btn--accent">Browse Designs <ArrowRightIcon class="icon" /></RouterLink>
        <RouterLink to="/signup?role=designer" class="btn">I'm a Designer</RouterLink>
        <RouterLink to="/signup?role=company" class="btn">I'm a Company</RouterLink>
      </div>
    </section>

    <section class="shell how">
      <h2>How it works</h2>
      <div class="steps">
        <article><strong>1</strong><h3>Browse portfolios</h3><p>Explore design works from talented university fashion students</p></article>
        <article><strong>2</strong><h3>Send a brief</h3><p>Contact designers directly with your collaboration requirements</p></article>
        <article><strong>3</strong><h3>Chat & collaborate</h3><p>Discuss details and build your collaboration together</p></article>
      </div>
    </section>

    <section class="shell latest">
      <header><h2>Latest uploads</h2><RouterLink to="/discover">View all</RouterLink></header>
      <div class="grid">
        <DesignCard v-for="design in latestDesigns" :key="design.id" :design="design" :designer-name="getDesignerName(design.designerId)" :designer-available="getDesignerAvailability(design.designerId)" />
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowRight as ArrowRightIcon } from 'lucide-vue-next';
import DesignCard from '@/components/DesignCard.vue';
import { useDesigners, useDesigns } from '@/composables/useApi';
import type { Design, Designer } from '@/types/models';

const latestDesigns = ref<Design[]>([]);
const designers = ref<Designer[]>([]);

onMounted(async () => {
  const [designsData, designersData] = await Promise.all([useDesigns(), useDesigners()]);
  latestDesigns.value = (designsData || []).filter((d) => d.isPublic).slice(0, 8);
  designers.value = designersData || [];
});

const getDesignerName = (designerId: string) => designers.value.find((item) => item.id === designerId)?.name || 'Unknown';
const getDesignerAvailability = (designerId: string) => designers.value.find((item) => item.id === designerId)?.availabilityStatus || false;
</script>

<style scoped>
.home {
  display: grid;
  gap: 56px;
  padding: 24px 0 12px;
}

.shell {
  width: min(100% - 32px, var(--container));
  margin: 0 auto;
}

.hero {
  text-align: center;
  display: grid;
  gap: 14px;
}

h1,
h2,
h3,
p {
  margin: 0;
}

h1 {
  font-size: clamp(30px, 5vw, 60px);
  line-height: 1.1;
}

p {
  color: var(--color-text-muted);
}

.hero__actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 10px 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--color-surface);
}

.btn--accent {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-contrast);
}

.icon {
  width: 14px;
  height: 14px;
}

.how {
  display: grid;
  gap: 16px;
}

.steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.steps article {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  padding: 14px;
  display: grid;
  gap: 8px;
}

.steps strong {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: color-mix(in srgb, var(--color-accent) 12%, white);
  color: var(--color-accent);
}

.latest {
  display: grid;
  gap: 14px;
}

.latest > header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.latest > header a {
  color: var(--color-accent);
  font-size: 14px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 980px) {
  .steps {
    grid-template-columns: 1fr;
  }

  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
