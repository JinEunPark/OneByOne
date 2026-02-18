<template>
  <section class="availability">
    <header class="availability__header">
      <h3>Collaboration Availability</h3>
      <label v-if="editable" class="switch">
        <span>{{ localDesigner.availabilityStatus ? 'ON' : 'OFF' }}</span>
        <button type="button" :class="localDesigner.availabilityStatus ? 'on' : 'off'" @click="toggleAvailability">
          <i />
        </button>
      </label>
      <strong v-else :class="localDesigner.availabilityStatus ? 'open' : 'closed'">{{ localDesigner.availabilityStatus ? 'Open' : 'Closed' }}</strong>
    </header>

    <div class="group">
      <h4>Capabilities</h4>
      <label v-for="capability in capabilities" :key="capability" class="line">
        <input type="checkbox" :checked="localDesigner.capabilities.includes(capability)" :disabled="!editable" @change="toggleCapability(capability)" />
        <span>{{ capability }}</span>
      </label>
    </div>

    <div class="group">
      <h4>Preferred collaboration types</h4>
      <div class="chips">
        <button v-for="type in collaborationTypes" :key="type" type="button" :class="localDesigner.preferredTypes.includes(type) ? 'chip chip--active' : 'chip'" :disabled="!editable" @click="toggleType(type)">
          {{ type }}
        </button>
      </div>
    </div>

    <div class="group">
      <h4>Lead time</h4>
      <input v-if="editable" v-model="localDesigner.leadTime" class="text-input" @change="emitUpdate" />
      <p v-else>{{ localDesigner.leadTime || '협의 가능' }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import type { Designer } from '@/types/models';

const props = withDefaults(defineProps<{ designer: Designer; editable?: boolean }>(), { editable: false });
const emit = defineEmits<{ update: [value: Partial<Designer>] }>();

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

<style scoped>
.availability {
  --card-bg: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--card-bg);
  padding: 18px;
  display: grid;
  gap: 16px;
}

.availability__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

h3,
h4 {
  margin: 0;
}

.group {
  display: grid;
  gap: 8px;
}

.line {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.switch {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 12px;
  color: var(--color-text-muted);
}

.switch button {
  position: relative;
  width: 44px;
  height: 24px;
  border: 0;
  border-radius: 999px;
}

.switch i {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.2s ease;
}

.switch .on {
  background: var(--color-accent);
}

.switch .on i {
  transform: translateX(20px);
}

.switch .off {
  background: #9ca3af;
}

.open {
  color: var(--color-accent);
}

.closed {
  color: var(--color-text-muted);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-surface);
  padding: 6px 10px;
  font-size: 13px;
}

.chip--active {
  background: var(--color-text);
  color: #fff;
  border-color: var(--color-text);
}

.text-input {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 8px 10px;
  background: var(--color-surface);
}

p {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 14px;
}
</style>
