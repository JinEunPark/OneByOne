<template>
  <section class="dash">
    <h1>Dashboard</h1>

    <div class="dash__layout">
      <aside class="tabs">
        <button :class="tabClass('profile')" @click="activeTab = 'profile'">My Profile</button>
        <button :class="tabClass('designs')" @click="activeTab = 'designs'">My Designs</button>
        <button :class="tabClass('inbox')" @click="activeTab = 'inbox'">
          Inbox
          <span v-if="unreadCount" class="badge">{{ unreadCount }}</span>
        </button>
      </aside>

      <div class="panel" v-if="activeTab === 'profile'">
        <div class="stats">
          <article><strong>{{ publicDesignCount }}</strong><span>Public designs</span></article>
          <article><strong>{{ unreadCount }}</strong><span>New inquiries</span></article>
        </div>

        <h2>Collaboration Availability</h2>
        <AvailabilityCard :designer="localDesigner" :editable="true" @update="handleUpdateAvailability" />

        <h2>Profile Information</h2>
        <form class="form-grid" @submit.prevent>
          <label><span>Name</span><input v-model="localDesigner.name" /></label>
          <label><span>School</span><input v-model="localDesigner.school" /></label>
          <label><span>Bio</span><textarea v-model="localDesigner.bio" rows="3" /></label>
          <button type="submit" class="btn btn--accent">Save Changes</button>
        </form>
      </div>

      <div class="panel" v-else-if="activeTab === 'designs'">
        <div class="head-row">
          <h2>My Designs</h2>
          <button class="btn btn--accent" @click="isUploadOpen = true"><PlusIcon class="icon" />Upload Design</button>
        </div>

        <article v-for="design in myDesigns" :key="design.id" class="design-item">
          <img :src="design.images[0]" :alt="design.title" />
          <div>
            <h3>{{ design.title }}</h3>
            <p>{{ design.category }}</p>
          </div>
          <span :class="design.isPublic ? 'state state--open' : 'state'">{{ design.isPublic ? 'Public' : 'Private' }}</span>
        </article>
      </div>

      <div class="panel" v-else>
        <h2>Inbox</h2>
        <RouterLink v-for="thread in myThreads" :key="thread.id" :to="`/messages/${thread.id}`" class="thread-item">
          <div>
            <h3>{{ getCompanyName(thread.companyId) }}</h3>
            <p v-if="thread.designId">Re: {{ getDesignTitle(thread.designId) }}</p>
            <small>{{ thread.lastMessage }}</small>
          </div>
          <time>{{ formatDate(thread.lastMessageTime) }}</time>
        </RouterLink>
      </div>
    </div>

    <div v-if="isUploadOpen" class="overlay">
      <div class="upload">
        <header>
          <h3>Upload Design</h3>
          <button class="btn" @click="closeUploadModal">X</button>
        </header>

        <form class="upload__form" @submit.prevent="handleUploadDesign">
          <label><span>Title *</span><input v-model="uploadForm.title" required /></label>
          <label><span>Category *</span><select v-model="uploadForm.category"><option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option></select></label>
          <label><span>Year *</span><input v-model.number="uploadForm.year" type="number" min="2000" max="2100" /></label>
          <label><span>Image URL *</span><input v-model="uploadForm.imageUrl" type="url" required placeholder="https://..." /></label>
          <label><span>Tags</span><input v-model="uploadForm.tags" placeholder="Minimal, Sustainable" /></label>
          <label><span>Style Tags</span><input v-model="uploadForm.styleTags" placeholder="Street, Workwear" /></label>
          <label><span>Output Purpose</span><input v-model="uploadForm.outputPurpose" placeholder="Lookbook, Uniform" /></label>
          <label><span>Concept</span><textarea v-model="uploadForm.concept" rows="3" /></label>
          <label><span>Materials</span><input v-model="uploadForm.materials" /></label>
          <label><span>Construction</span><input v-model="uploadForm.construction" /></label>
          <label><span>Silhouette</span><input v-model="uploadForm.silhouette" /></label>
          <label class="check"><input v-model="uploadForm.isPublic" type="checkbox" /><span>Set as public</span></label>

          <footer>
            <button type="button" class="btn" @click="closeUploadModal">Cancel</button>
            <button type="submit" class="btn btn--accent" :disabled="uploading">{{ uploading ? 'Uploading...' : 'Upload' }}</button>
          </footer>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue';
import { RouterLink } from 'vue-router';
import { Plus as PlusIcon } from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';
import { createDesign, useCompanies, useDesigns, useThreads } from '@/composables/useApi';
import AvailabilityCard from '@/components/AvailabilityCard.vue';
import type { Company, Design, Designer, Thread } from '@/types/models';

const authStore = useAuthStore();
const currentUser = computed(() => authStore.currentUser as Designer | null);
const localDesigner = reactive<Designer>({ ...(currentUser.value || ({} as Designer)) });
const activeTab = ref<'profile' | 'designs' | 'inbox'>('profile');

const designs = ref<Design[]>([]);
const threads = ref<Thread[]>([]);
const companies = ref<Company[]>([]);

const isUploadOpen = ref(false);
const uploading = ref(false);
const categories: Design['category'][] = ['Outer', 'Tops', 'Bottoms', 'Dress', 'Set-up', 'Other'];
const uploadForm = reactive({ title: '', category: 'Outer' as Design['category'], year: new Date().getFullYear(), imageUrl: '', tags: '', styleTags: '', outputPurpose: '', concept: '', materials: '', construction: '', silhouette: '', isPublic: true });

const loadDashboardData = async (userId: string) => {
  const [designData, threadData, companyData] = await Promise.all([useDesigns({ designerId: userId }), useThreads(userId), useCompanies()]);
  designs.value = designData;
  threads.value = threadData;
  companies.value = companyData;
};

onMounted(async () => {
  if (currentUser.value?.id) await loadDashboardData(currentUser.value.id);
});

watch(
  () => authStore.currentUser,
  (user) => {
    if (user?.role === 'designer') {
      Object.assign(localDesigner, user);
      void loadDashboardData(user.id);
    }
  },
  { immediate: true }
);

const myDesigns = computed(() => designs.value);
const myThreads = computed(() => {
  const userId = currentUser.value?.id;
  return userId ? threads.value.filter((t) => t.designerId === userId) : [];
});
const publicDesignCount = computed(() => myDesigns.value.filter((d) => d.isPublic).length);
const unreadCount = computed(() => myThreads.value.filter((t) => t.unread).length);

const tabClass = (tab: 'profile' | 'designs' | 'inbox') => (activeTab.value === tab ? 'tab tab--active' : 'tab');

function handleUpdateAvailability(updates: Partial<Designer>) {
  Object.assign(localDesigner, updates);
}

function getCompanyName(companyId: string) {
  const company = companies.value.find((item) => item.id === companyId);
  return company?.companyName || company?.name || 'Unknown Company';
}

function getDesignTitle(designId: string) {
  return myDesigns.value.find((d) => d.id === designId)?.title || '';
}

function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString();
}

function parseCommaValues(input: string) {
  return input.split(',').map((item) => item.trim()).filter(Boolean);
}

function closeUploadModal() {
  isUploadOpen.value = false;
  Object.assign(uploadForm, { title: '', category: 'Outer', year: new Date().getFullYear(), imageUrl: '', tags: '', styleTags: '', outputPurpose: '', concept: '', materials: '', construction: '', silhouette: '', isPublic: true });
}

async function handleUploadDesign() {
  if (!currentUser.value || !uploadForm.title.trim() || !uploadForm.imageUrl.trim()) {
    alert('Title and image URL are required.');
    return;
  }

  uploading.value = true;
  try {
    const created = await createDesign({
      designerId: currentUser.value.id,
      title: uploadForm.title.trim(),
      category: uploadForm.category,
      year: uploadForm.year,
      images: [uploadForm.imageUrl.trim()],
      tags: parseCommaValues(uploadForm.tags),
      styleTags: parseCommaValues(uploadForm.styleTags),
      outputPurpose: parseCommaValues(uploadForm.outputPurpose),
      concept: uploadForm.concept.trim() || undefined,
      materials: uploadForm.materials.trim() || undefined,
      construction: uploadForm.construction.trim() || undefined,
      silhouette: uploadForm.silhouette.trim() || undefined,
      isPublic: uploadForm.isPublic
    });
    designs.value.unshift(created);
    closeUploadModal();
  } finally {
    uploading.value = false;
  }
}
</script>

<style scoped>
.dash {
  width: min(100% - 32px, var(--container));
  margin: 28px auto;
}

h1,
h2,
h3,
p,
small {
  margin: 0;
}

h1 {
  margin-bottom: 16px;
}

.dash__layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 18px;
}

.tabs {
  display: grid;
  gap: 8px;
}

.tab {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  text-align: left;
  padding: 10px;
}

.tab--active {
  border-color: var(--color-accent);
  background: color-mix(in srgb, var(--color-accent) 10%, white);
}

.badge {
  margin-left: 8px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--color-danger);
  color: #fff;
  font-size: 12px;
}

.panel {
  display: grid;
  gap: 14px;
}

.stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.stats article {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  padding: 14px;
  display: grid;
  gap: 4px;
}

.stats strong {
  font-size: 28px;
}

.stats span,
.design-item p,
.thread-item p,
.thread-item small,
time {
  color: var(--color-text-muted);
}

.form-grid,
.upload__form {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  padding: 14px;
  display: grid;
  gap: 10px;
}

label {
  display: grid;
  gap: 6px;
}

label span {
  font-size: 13px;
  color: var(--color-text-muted);
}

input,
select,
textarea {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  padding: 8px 10px;
}

.btn {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  padding: 8px 12px;
  display: inline-flex;
  gap: 6px;
  align-items: center;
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

.head-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.design-item,
.thread-item {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  padding: 12px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
}

.design-item img {
  width: 56px;
  height: 72px;
  border-radius: var(--radius-sm);
  object-fit: cover;
}

.state {
  font-size: 12px;
  color: var(--color-text-muted);
}

.state--open {
  color: var(--color-accent);
}

.thread-item {
  align-items: flex-start;
}

.thread-item time {
  font-size: 12px;
}

.overlay {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.45);
  padding: 16px;
}

.upload {
  width: min(760px, 100%);
  max-height: 90vh;
  overflow: auto;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
}

.upload > header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px;
  border-bottom: 1px solid var(--color-border);
}

.check {
  display: flex;
  align-items: center;
  gap: 8px;
}

.check input {
  width: auto;
}

footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

@media (max-width: 900px) {
  .dash__layout {
    grid-template-columns: 1fr;
  }

  .stats {
    grid-template-columns: 1fr;
  }
}
</style>
