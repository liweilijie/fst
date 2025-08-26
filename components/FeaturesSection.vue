<template>
  <section class="section-padding bg-white">
    <div class="container-custom">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div 
          v-for="feature in features" 
          :key="feature.title"
          class="text-center"
        >
          <!-- Icon -->
          <div class="w-16 h-16 bg-accent-button rounded-full flex items-center justify-center mx-auto mb-6">
            <component :is="feature.icon" class="w-8 h-8 text-accent-buttonText" />
          </div>

          <!-- Content -->
          <h3 class="heading-md text-brand-dark mb-4">
            {{ feature.title }}
          </h3>
          <p class="text-body text-gray-600 max-w-sm mx-auto">
            {{ feature.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const features = [
  {
    title: 'On Time',
    description: 'We respect your time with planning and predictable project timelines.',
    icon: 'ClockIcon'
  },
  {
    title: 'ISO Certified',
    description: 'We maintain the highest standards of quality and safety in all our projects.',
    icon: 'ShieldCheckIcon'
  },
  {
    title: 'Quality Materials',
    description: 'We use trusted brands and durable materials suited for Texas conditions.',
    icon: 'CubeIcon'
  }
]

// Icon components
const ClockIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  `
}

const ShieldCheckIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  `
}

const CubeIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  `
}
</script>
