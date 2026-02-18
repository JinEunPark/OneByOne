<template>
  <div class="min-h-screen bg-background">
    <AppHeader />

    <div v-if="design && designer" class="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <RouterLink to="/discover" class="inline-flex items-center gap-2 text-sm text-muted-foreground mb-8">Back to Discover</RouterLink>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div class="space-y-4">
          <div class="aspect-[3/4] bg-muted rounded-xl overflow-hidden">
            <img :src="design.images[currentImageIndex]" :alt="design.title" class="w-full h-full object-cover" />
          </div>
        </div>

        <div class="space-y-6">
          <div class="bg-card border border-border rounded-xl p-6 space-y-4">
            <div>
              <h1 class="text-2xl md:text-3xl font-medium mb-2">{{ design.title }}</h1>
              <p class="text-muted-foreground">{{ design.category }}</p>
            </div>

            <div class="flex flex-wrap gap-2">
              <Chips v-for="tag in [...design.tags, ...design.styleTags]" :key="tag" variant="tag" :label="tag" />
            </div>

            <button v-if="currentUser?.role === 'company'" class="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg" @click="showInquiryModal = true">
              Send Collaboration Brief
            </button>

            <div v-if="!currentUser" class="p-4 bg-muted/30 rounded-lg text-center space-y-3">
              <p class="text-sm text-muted-foreground">Login as a company to send a brief</p>
              <div class="flex gap-2">
                <RouterLink to="/login" class="flex-1 px-4 py-2 text-sm text-center border border-border rounded-lg">Login</RouterLink>
                <RouterLink to="/signup?role=company" class="flex-1 px-4 py-2 text-sm text-center bg-accent text-accent-foreground rounded-lg">Sign up</RouterLink>
              </div>
            </div>
          </div>

          <Chips v-if="designer.availabilityStatus" variant="collaboration" />
        </div>
      </div>

      <div class="mt-16 space-y-12 max-w-4xl pb-24 lg:pb-0">
        <section v-if="design.concept">
          <h2 class="text-xl font-medium mb-4">Concept / Intent</h2>
          <p class="text-foreground/80 leading-relaxed">{{ design.concept }}</p>
        </section>

        <section>
          <h2 class="text-xl font-medium mb-4">Details</h2>
          <div class="space-y-3">
            <div v-if="design.materials" class="flex border-b border-border pb-3"><span class="w-40 text-sm text-muted-foreground">Material</span><span class="flex-1 text-sm">{{ design.materials }}</span></div>
            <div v-if="design.construction" class="flex border-b border-border pb-3"><span class="w-40 text-sm text-muted-foreground">Construction</span><span class="flex-1 text-sm">{{ design.construction }}</span></div>
            <div v-if="design.silhouette" class="flex border-b border-border pb-3"><span class="w-40 text-sm text-muted-foreground">Silhouette</span><span class="flex-1 text-sm">{{ design.silhouette }}</span></div>
          </div>
        </section>

        <section>
          <h2 class="text-xl font-medium mb-4">Collaboration Availability</h2>
          <AvailabilityCard :designer="designer" />
        </section>

        <section>
          <h2 class="text-xl font-medium mb-4">Designer</h2>
          <DesignerCard :designer="designer" />
        </section>
      </div>
    </div>

    <div v-else class="container mx-auto px-4 py-20 text-center">
      <h1 class="text-2xl font-medium mb-4">Design not found</h1>
      <RouterLink to="/discover" class="text-accent">Back to Discover</RouterLink>
    </div>

    <AppFooter />

    <InquiryModal v-if="design && designer" :open="showInquiryModal" :design="design" :designer="designer" @close="showInquiryModal = false" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import Chips from '@/components/Chips.vue';
import DesignerCard from '@/components/DesignerCard.vue';
import AvailabilityCard from '@/components/AvailabilityCard.vue';
import InquiryModal from '@/components/InquiryModal.vue';
import { apiClient } from '@/services/api';
import { useSession } from '@/composables/useSession';
import type { Design, Designer } from '@/types/models';

const route = useRoute();
const { currentUser } = useSession();

const design = ref<Design | null>(null);
const designer = ref<Designer | null>(null);
const currentImageIndex = ref(0);
const showInquiryModal = ref(false);

onMounted(async () => {
  const id = route.params.id as string;
  design.value = await apiClient.getDesignById(id);
  if (design.value) {
    designer.value = await apiClient.getDesignerById(design.value.designerId);
  }
});
</script>
