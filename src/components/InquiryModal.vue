<template>
  <div v-if="isOpen" class="overlay">
    <div class="modal">
      <template v-if="!submitted">
        <header class="modal__header">
          <h2>Send Collaboration Brief</h2>
          <button type="button" class="ghost" @click="$emit('close')"><XIcon /></button>
        </header>

        <section class="target">
          <img :src="design.images[0]" :alt="design.title" />
          <div>
            <h3>{{ design.title }}</h3>
            <p>To: {{ designer.name }}</p>
          </div>
        </section>

        <form class="form" @submit.prevent="handleSubmit">
          <label>
            <span>Deliverable Type *</span>
            <select v-model="formData.deliverableType" required>
              <option value="">Select deliverable type</option>
              <option v-for="type in deliverableTypes" :key="type" :value="type">{{ type }}</option>
            </select>
          </label>

          <label>
            <span>Timeline *</span>
            <input v-model="formData.timeline" type="date" :disabled="formData.timelineUndecided" />
          </label>

          <label class="check-line">
            <input v-model="formData.timelineUndecided" type="checkbox" @change="formData.timeline = ''" />
            <span>Undecided</span>
          </label>

          <label>
            <span>Reference Link *</span>
            <input v-model="formData.referenceLink" type="url" required placeholder="https://..." />
          </label>

          <label>
            <span>Brief Description</span>
            <textarea v-model="formData.description" rows="3" />
          </label>

          <label>
            <span>Company One-liner</span>
            <input v-model="formData.companyOneLiner" />
          </label>

          <label>
            <span>Contact Email</span>
            <input v-model="formData.contactEmail" type="email" />
          </label>

          <footer class="actions">
            <button type="button" class="btn btn--ghost" @click="$emit('close')">Cancel</button>
            <button type="submit" class="btn btn--accent">Send Brief</button>
          </footer>
        </form>
      </template>

      <section v-else class="done">
        <h2>Brief sent successfully!</h2>
        <p>{{ designer.name }} will receive your collaboration brief.</p>
        <div class="actions">
          <button class="btn btn--ghost" @click="$emit('close')">Close</button>
          <RouterLink to="/messages" class="btn btn--accent">Go to Messages</RouterLink>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { X as XIcon } from 'lucide-vue-next';
import { sendBrief } from '@/composables/useApi';
import type { Design, Designer } from '@/types/models';

const props = defineProps<{ design: Design; designer: Designer; isOpen: boolean }>();
defineEmits<{ close: [] }>();

const submitted = ref(false);
const deliverableTypes = ['Design proposal', 'Uniform', 'Lookbook', 'Collaboration capsule', 'Sample making'];
const formData = reactive({
  deliverableType: '',
  timeline: '',
  timelineUndecided: false,
  referenceLink: '',
  description: '',
  companyOneLiner: 'Modern design agency focused on sustainable brands',
  contactEmail: 'contact@company.com'
});

async function handleSubmit() {
  if (!formData.deliverableType || !formData.referenceLink) {
    alert('Please fill in all required fields');
    return;
  }
  if (!formData.timelineUndecided && !formData.timeline) {
    alert('Please specify timeline or check "Undecided"');
    return;
  }

  await sendBrief({ ...formData, designId: props.design.id, designerId: props.designer.id });
  submitted.value = true;
}
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(10, 10, 10, 0.45);
  display: grid;
  place-items: center;
  padding: 18px;
}

.modal {
  width: min(780px, 100%);
  max-height: 90vh;
  overflow: auto;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
}

.modal__header,
.target,
.form,
.done {
  padding: 18px;
}

.modal__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--color-border);
}

.ghost {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: transparent;
  width: 34px;
  height: 34px;
}

.target {
  display: flex;
  gap: 12px;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface-soft);
}

.target img {
  width: 60px;
  height: 76px;
  border-radius: var(--radius-sm);
  object-fit: cover;
}

.form {
  display: grid;
  gap: 12px;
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
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 9px 10px;
  background: var(--color-surface);
}

.check-line {
  display: flex;
  align-items: center;
  gap: 8px;
}

.check-line input {
  width: auto;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 4px;
}

.btn {
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  padding: 9px 13px;
}

.btn--ghost {
  background: var(--color-surface);
}

.btn--accent {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-contrast);
}

.done {
  display: grid;
  gap: 10px;
}

h2,
h3,
p {
  margin: 0;
}

p {
  color: var(--color-text-muted);
}
</style>
