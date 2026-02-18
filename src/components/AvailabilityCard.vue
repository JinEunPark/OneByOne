<template>
  <div class="bg-card border border-border rounded-xl p-6">
    <div class="flex items-center justify-between mb-6">
      <h3 class="text-lg font-medium">Collaboration Availability</h3>
      <label v-if="editable" class="flex items-center gap-2 cursor-pointer">
        <span class="text-sm text-muted-foreground">{{ localDesigner.availabilityStatus ? 'ON' : 'OFF' }}</span>
        <button
          class="relative w-11 h-6 rounded-full transition-colors"
          :class="localDesigner.availabilityStatus ? 'bg-accent' : 'bg-muted'"
          @click="toggleAvailability"
        >
          <span class="absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform" :class="localDesigner.availabilityStatus ? 'translate-x-5' : ''" />
        </button>
      </label>
      <span v-else class="text-sm font-medium" :class="localDesigner.availabilityStatus ? 'text-accent' : 'text-muted-foreground'">
        {{ localDesigner.availabilityStatus ? 'Open' : 'Closed' }}
      </span>
    </div>

    <div class="mb-6">
      <h4 class="text-sm font-medium text-foreground mb-3">Capabilities</h4>
      <div class="space-y-2">
        <label v-for="capability in capabilities" :key="capability" class="flex items-start gap-3" :class="editable ? 'cursor-pointer' : ''">
          <button
            class="w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 mt-0.5"
            :class="localDesigner.capabilities.includes(capability) ? 'bg-foreground border-foreground text-card' : 'border-border bg-card'"
            @click="toggleCapability(capability)"
          >
            {{ localDesigner.capabilities.includes(capability) ? '✓' : '' }}
          </button>
          <span class="text-sm text-foreground">{{ capability }}</span>
        </label>
      </div>
    </div>

    <div class="mb-6">
      <h4 class="text-sm font-medium text-foreground mb-3">Preferred collaboration types</h4>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="type in collaborationTypes"
          :key="type"
          class="px-3 py-1.5 text-sm rounded-full border transition-colors"
          :class="localDesigner.preferredTypes.includes(type) ? 'bg-foreground text-card border-foreground' : 'bg-card text-foreground border-border'"
          :disabled="!editable"
          @click="toggleType(type)"
        >
          {{ type }}
        </button>
      </div>
    </div>

    <div>
      <h4 class="text-sm font-medium text-foreground mb-2">Lead time</h4>
      <input
        v-if="editable"
        v-model="localDesigner.leadTime"
        type="text"
        placeholder="협의 가능 / 3주 이상 권장"
        class="w-full px-3 py-2 border border-border rounded-lg bg-input-background"
        @change="emitUpdate"
      />
      <p v-else class="text-sm text-foreground/80">{{ localDesigner.leadTime || '협의 가능' }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import type { Designer } from '@/types/models';

const props = withDefaults(
  defineProps<{
    designer: Designer;
    editable?: boolean;
  }>(),
  { editable: false }
);

const emit = defineEmits<{
  update: [value: Partial<Designer>];
}>();

const capabilities = ['Design concept / sketches', 'Pattern / tech pack', 'Sample making'];
const collaborationTypes = ['Uniform', 'Lookbook', 'Collaboration capsule', 'Goods'];

const localDesigner = reactive<Designer>({ ...props.designer });

watch(
  () => props.designer,
  (value) => Object.assign(localDesigner, value),
  { deep: true }
);

function emitUpdate() {
  emit('update', { ...localDesigner });
}

function toggleAvailability() {
  if (!props.editable) return;
  localDesigner.availabilityStatus = !localDesigner.availabilityStatus;
  emitUpdate();
}

function toggleCapability(capability: string) {
  if (!props.editable) return;
  const has = localDesigner.capabilities.includes(capability);
  localDesigner.capabilities = has
    ? localDesigner.capabilities.filter((c) => c !== capability)
    : [...localDesigner.capabilities, capability];
  emitUpdate();
}

function toggleType(type: string) {
  if (!props.editable) return;
  const has = localDesigner.preferredTypes.includes(type);
  localDesigner.preferredTypes = has
    ? localDesigner.preferredTypes.filter((t) => t !== type)
    : [...localDesigner.preferredTypes, type].slice(0, 2);
  emitUpdate();
}
</script>
