<template>
  <main class="shell detail">
    <RouterLink to="/discover" class="back">Back to Discover</RouterLink>

    <section v-if="!design" class="empty">
      <h1>Design not found</h1>
      <RouterLink to="/discover">Back to Discover</RouterLink>
    </section>

    <template v-else>
      <section class="top">
        <div class="gallery">
          <img :src="design.images[currentImageIndex]" :alt="design.title" class="main-image" />
          <div v-if="design.images.length > 1" class="thumbs">
            <button v-for="(img, index) in design.images" :key="index" :class="currentImageIndex === index ? 'thumb thumb--active' : 'thumb'" @click="currentImageIndex = index"><img :src="img" alt="" /></button>
          </div>
        </div>

        <aside class="summary">
          <h1>{{ design.title }}</h1>
          <p>{{ design.category }}</p>
          <div class="tags">
            <TagChip v-for="(tag, index) in design.tags" :key="index" :label="tag" />
            <TagChip v-for="(tag, index) in design.styleTags" :key="`s-${index}`" :label="tag" />
          </div>

          <button v-if="canSendBrief" class="btn btn--accent" @click="showInquiryModal = true">Send Collaboration Brief</button>
          <div v-if="!authStore.isLoggedIn" class="notice"><p>Login as a company to send a brief</p><div><RouterLink to="/login" class="btn">Login</RouterLink><RouterLink to="/signup?role=company" class="btn btn--accent">Sign up</RouterLink></div></div>
          <CollaborationBadge v-if="designer?.availabilityStatus" />
        </aside>
      </section>

      <section class="info">
        <article v-if="design.concept"><h2>Concept / Intent</h2><p>{{ design.concept }}</p></article>
        <article>
          <h2>Details</h2>
          <dl>
            <div v-if="design.materials"><dt>Material</dt><dd>{{ design.materials }}</dd></div>
            <div v-if="design.construction"><dt>Construction</dt><dd>{{ design.construction }}</dd></div>
            <div v-if="design.silhouette"><dt>Silhouette</dt><dd>{{ design.silhouette }}</dd></div>
          </dl>
        </article>
        <article v-if="designer"><h2>Collaboration Availability</h2><AvailabilityCard :designer="designer" :editable="false" /></article>
        <article v-if="designer"><h2>Designer</h2><DesignerCard :designer="designer" /></article>
      </section>
    </template>

    <InquiryModal v-if="design && designer" :design="design" :designer="designer" :is-open="showInquiryModal" @close="showInquiryModal = false" />
  </main>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useDesignDetail, useDesignerProfile } from '@/composables/useApi';
import TagChip from '@/components/TagChip.vue';
import CollaborationBadge from '@/components/CollaborationBadge.vue';
import AvailabilityCard from '@/components/AvailabilityCard.vue';
import DesignerCard from '@/components/DesignerCard.vue';
import InquiryModal from '@/components/InquiryModal.vue';
import type { Design, Designer } from '@/types/models';

const route = useRoute();
const authStore = useAuthStore();

const design = ref<Design | null>(null);
const designer = ref<Designer | null>(null);
const currentImageIndex = ref(0);
const showInquiryModal = ref(false);
const canSendBrief = computed(() => authStore.isCompany);

watch(
  () => route.params.id,
  async (id) => {
    if (typeof id !== 'string') return;
    design.value = await useDesignDetail(id);
    designer.value = design.value?.designerId ? await useDesignerProfile(design.value.designerId) : null;
    currentImageIndex.value = 0;
  },
  { immediate: true }
);
</script>

<style scoped>
.shell {
  width: min(100% - 32px, var(--container));
  margin: 24px auto;
}

h1,
h2,
p,
dl,
dt,
dd {
  margin: 0;
}

.back {
  color: var(--color-text-muted);
  font-size: 14px;
}

.top {
  margin-top: 12px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 16px;
}

.gallery,
.summary {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  padding: 12px;
}

.main-image {
  width: 100%;
  border-radius: var(--radius-sm);
  aspect-ratio: 3 / 4;
  object-fit: cover;
}

.thumbs {
  margin-top: 10px;
  display: flex;
  gap: 6px;
}

.thumb {
  width: 58px;
  height: 74px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0;
  overflow: hidden;
  background: transparent;
}

.thumb--active {
  border-color: var(--color-accent);
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.summary {
  display: grid;
  gap: 10px;
  align-content: start;
}

.summary > p,
.notice p {
  color: var(--color-text-muted);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.notice {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface-soft);
  padding: 10px;
  display: grid;
  gap: 8px;
}

.notice > div {
  display: flex;
  gap: 8px;
}

.btn {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  padding: 8px 12px;
}

.btn--accent {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-contrast);
}

.info {
  margin-top: 14px;
  display: grid;
  gap: 12px;
}

.info article {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  padding: 12px;
  display: grid;
  gap: 8px;
}

.info article > p,
dd {
  color: var(--color-text-muted);
}

dl {
  display: grid;
  gap: 8px;
}

.info div {
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 10px;
}

.empty {
  margin-top: 16px;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  padding: 18px;
  display: grid;
  gap: 8px;
}

.empty a {
  color: var(--color-accent);
}

@media (max-width: 980px) {
  .top {
    grid-template-columns: 1fr;
  }
}
</style>
