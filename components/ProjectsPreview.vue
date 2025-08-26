<template>
  <section class="section-padding bg-white">
    <div class="container-custom">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="heading-lg text-brand-dark mb-6">
          {{ $t('home.projects.title') }}
        </h2>
        <p class="text-body text-gray-600 max-w-3xl mx-auto">
          {{ $t('home.projects.description') }}
        </p>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        <div 
          v-for="(project, index) in projects" 
          :key="project.id"
          class="card group hover:shadow-lg transition-all duration-300"
        >
          <!-- Project Image -->
          <div class="aspect-[4/3] overflow-hidden bg-gray-200">
            <img 
              :src="`/images/project-${index + 1}.jpg`" 
              :alt="project.title"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              @error="$event.target.style.display = 'none'"
            />
            <!-- Placeholder when image fails to load -->
            <div class="w-full h-full flex items-center justify-center text-gray-500">
              <div class="text-center">
                <svg class="w-12 h-12 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <p class="text-xs">{{ project.title }}</p>
              </div>
            </div>
          </div>
          
          <!-- Project Content -->
          <div class="p-6">
            <h3 class="heading-md text-brand-dark mb-2">
              {{ project.title }}
            </h3>
            <p class="text-gray-600 mb-4">
              {{ project.description }}
            </p>
            
            <!-- Project Tags -->
            <div class="flex flex-wrap gap-2 mb-4">
              <span 
                v-for="tag in project.tags" 
                :key="tag"
                class="px-3 py-1 bg-accent-button/10 text-accent-button text-sm rounded-full"
              >
                {{ tag }}
              </span>
            </div>
            
            <!-- Project Stats -->
            <div class="flex items-center justify-between text-sm text-gray-500">
              <span>{{ project.area }}</span>
              <span>{{ project.completion }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- View All Button -->
      <div class="text-center">
        <NuxtLink :to="localePath('/projects')" class="btn-primary text-lg px-8 py-4">
          {{ $t('home.projects.viewAll') }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
// Get i18n composables
const localePath = useLocalePath()

const { t } = useI18n()

const projects = [
  {
    id: 1,
    title: t('home.projects.office.title'),
    description: t('home.projects.office.description'),
    tags: [t('home.projects.office.tags.commercial'), t('home.projects.office.tags.office'), t('home.projects.office.tags.modern')],
    area: t('home.projects.office.area'),
    completion: '2024'
  },
  {
    id: 2,
    title: t('home.projects.home.title'),
    description: t('home.projects.home.description'),
    tags: [t('home.projects.home.tags.residential'), t('home.projects.home.tags.custom'), t('home.projects.home.tags.luxury')],
    area: t('home.projects.home.area'),
    completion: '2024'
  },
  {
    id: 3,
    title: t('home.projects.renovation.title'),
    description: t('home.projects.renovation.description'),
    tags: [t('home.projects.renovation.tags.renovation'), t('home.projects.renovation.tags.historic'), t('home.projects.renovation.tags.restoration')],
    area: t('home.projects.renovation.area'),
    completion: '2023'
  }
]
</script>
