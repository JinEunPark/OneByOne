<template>
  <div v-if="open" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
    <div class="bg-card rounded-xl max-w-2xl w-full my-8 shadow-xl">
      <template v-if="!submitted">
        <div class="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <h2 class="text-xl font-medium">Send Collaboration Brief</h2>
          <button class="p-2 hover:bg-secondary rounded-lg" @click="emit('close')">✕</button>
        </div>

        <div class="px-6 py-4 bg-muted/30 border-b border-border">
          <div class="flex items-center gap-4">
            <img :src="design.images[0]" :alt="design.title" class="w-16 h-20 object-cover rounded-lg" />
            <div>
              <h3 class="font-medium">{{ design.title }}</h3>
              <p class="text-sm text-muted-foreground">To: {{ designer.name }}</p>
            </div>
          </div>
        </div>

        <form class="p-6 space-y-6" @submit.prevent="submit">
          <div class="space-y-2">
            <label class="block text-sm font-medium">Deliverable Type *</label>
            <select v-model="form.deliverableType" required class="w-full px-4 py-3 border border-border rounded-lg bg-input-background">
              <option value="">Select deliverable type</option>
              <option v-for="type in deliverableTypes" :key="type" :value="type">{{ type }}</option>
            </select>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">Timeline *</label>
            <input v-model="form.timeline" type="date" :disabled="form.timelineUndecided" class="w-full px-4 py-3 border border-border rounded-lg bg-input-background" />
            <label class="flex items-center gap-2">
              <input v-model="form.timelineUndecided" type="checkbox" class="w-4 h-4" />
              <span class="text-sm text-muted-foreground">Undecided</span>
            </label>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">Reference Link *</label>
            <input v-model="form.referenceLink" type="url" required placeholder="https://..." class="w-full px-4 py-3 border border-border rounded-lg bg-input-background" />
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">Brief Description</label>
            <textarea v-model="form.description" rows="4" class="w-full px-4 py-3 border border-border rounded-lg bg-input-background resize-none" />
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">Company One-liner</label>
            <input v-model="form.companyOneLiner" type="text" class="w-full px-4 py-3 border border-border rounded-lg bg-input-background" />
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">Contact Email *</label>
            <input v-model="form.contactEmail" type="email" required class="w-full px-4 py-3 border border-border rounded-lg bg-input-background" />
          </div>

          <div class="flex gap-3 pt-4">
            <button type="button" class="flex-1 px-6 py-3 border border-border rounded-lg" @click="emit('close')">Cancel</button>
            <button type="submit" class="flex-1 px-6 py-3 bg-accent text-accent-foreground rounded-lg">Send Brief</button>
          </div>
        </form>
      </template>

      <div v-else class="p-12 text-center">
        <div class="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-6">✓</div>
        <h2 class="text-2xl font-medium mb-3">Brief sent successfully!</h2>
        <p class="text-muted-foreground mb-8">{{ designer.name }} will receive your collaboration brief.</p>
        <div class="flex gap-3 max-w-sm mx-auto">
          <button class="flex-1 px-6 py-3 border border-border rounded-lg" @click="emit('close')">Close</button>
          <RouterLink to="/messages" class="flex-1 px-6 py-3 bg-accent text-accent-foreground rounded-lg">Go to Messages</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { apiClient } from '@/services/api';
import type { Design, Designer } from '@/types/models';

const props = defineProps<{
  open: boolean;
  design: Design;
  designer: Designer;
}>();

const emit = defineEmits<{ close: [] }>();

const submitted = ref(false);
const deliverableTypes = ['Design proposal', 'Uniform', 'Lookbook', 'Collaboration capsule', 'Sample making'];
const form = reactive({
  deliverableType: '',
  timeline: '',
  timelineUndecided: false,
  referenceLink: '',
  description: '',
  companyOneLiner: 'Modern design agency focused on sustainable brands',
  contactEmail: 'contact@company.com'
});

async function submit() {
  if (!form.deliverableType || !form.referenceLink || (!form.timelineUndecided && !form.timeline)) {
    alert('Required fields are missing.');
    return;
  }

  await apiClient.sendBrief({
    designId: props.design.id,
    designerId: props.designer.id,
    deliverableType: form.deliverableType,
    timeline: form.timeline,
    timelineUndecided: form.timelineUndecided,
    referenceLink: form.referenceLink,
    description: form.description,
    companyOneLiner: form.companyOneLiner,
    contactEmail: form.contactEmail
  });

  submitted.value = true;
}
</script>
