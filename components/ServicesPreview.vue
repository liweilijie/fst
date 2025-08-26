<template>
  <section class="section-padding bg-gray-50">
    <div class="container-custom">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="heading-lg text-brand-dark mb-6">
          Our Full-Spectrum Construction Services
        </h2>
        <p class="text-body text-gray-600 max-w-3xl mx-auto">
          From residential to commercial, we provide comprehensive construction solutions tailored to your needs.
        </p>
      </div>

      <!-- Services Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="service in services" 
          :key="service.title"
          class="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow duration-300"
        >
          <!-- Service Icon -->
          <div class="w-16 h-16 bg-accent-button/10 rounded-xl flex items-center justify-center mb-6">
            <component :is="service.icon" class="w-8 h-8 text-accent-button" />
          </div>
          
          <!-- Service Content -->
          <h3 class="heading-md text-brand-dark mb-4">
            {{ service.title }}
          </h3>
          <p class="text-gray-600 mb-6">
            {{ service.description }}
          </p>
          
          <!-- CTA Button -->
          <button class="btn-primary w-full">
            Enquire Now
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const services = [
  {
    title: 'Residential Construction',
    description: 'Custom-built homes designed with care, quality, and Austin\'s unique character in mind.',
    icon: 'HomeIcon'
  },
  {
    title: 'Commercial Buildings',
    description: 'Smart, scalable commercial spaces that support growth and reflect your business values.',
    icon: 'BuildingIcon'
  },
  {
    title: 'Renovation & Remodeling',
    description: 'Transform existing spaces with modern upgrades, improved function, and fresh appeal.',
    icon: 'WrenchIcon'
  }
]

// Icon components
const HomeIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  `
}

const BuildingIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  `
}

const WrenchIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  `
}
</script>
