<template>
  <div>
    <!-- Hero Banner -->
    <section class="bg-gradient-to-r from-dark-800 to-dark-700 text-white section-padding">
      <div class="container-custom text-center">
        <h1 class="heading-xl mb-6">Our Services</h1>
        <p class="text-xl text-gray-300 max-w-3xl mx-auto">
          Comprehensive construction solutions tailored to your needs, from concept to completion.
        </p>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div 
            v-for="service in services" 
            :key="service.id"
            :id="service.anchor"
            class="card p-8 hover:shadow-lg transition-all duration-300"
          >
            <!-- Service Icon -->
            <div class="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
              <component :is="service.icon" class="w-10 h-10 text-primary-600" />
            </div>
            
            <!-- Service Content -->
            <h2 class="heading-lg text-dark-800 mb-4">{{ service.title }}</h2>
            <p class="text-body text-gray-600 mb-6">
              {{ service.description }}
            </p>
            
            <!-- Service Features -->
            <ul class="space-y-3 mb-8">
              <li v-for="feature in service.features" :key="feature" class="flex items-start">
                <svg class="w-5 h-5 text-primary-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span class="text-gray-700">{{ feature }}</span>
              </li>
            </ul>
            
            <!-- CTA Button -->
            <button class="btn-primary">
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Process -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="heading-lg text-dark-800 mb-6">Our Process</h2>
          <p class="text-body text-gray-600 max-w-3xl mx-auto">
            We follow a proven methodology to ensure your project is completed on time, within budget, and to your exact specifications.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(step, index) in process" :key="step.title" class="text-center">
            <div class="relative">
              <div class="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                {{ index + 1 }}
              </div>
              <!-- Connector Line -->
              <div v-if="index < process.length - 1" class="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-primary-200 transform -translate-y-1/2"></div>
            </div>
            <h3 class="heading-md text-dark-800 mb-4">{{ step.title }}</h3>
            <p class="text-gray-600">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section-padding bg-primary-600 text-white">
      <div class="container-custom text-center">
        <h2 class="heading-lg text-white mb-6">Ready to Start Your Project?</h2>
        <p class="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          Let's discuss your construction needs and how we can bring your vision to life.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button class="btn-secondary text-lg px-8 py-4 bg-white text-primary-600 hover:bg-gray-50">
            Get Free Quote
          </button>
          <button class="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-600">
            Schedule Consultation
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Our Services - Brikly Construction',
  meta: [
    { name: 'description', content: 'Explore Brikly Construction\'s comprehensive services including residential construction, commercial buildings, and renovation projects.' }
  ]
})

const services = [
  {
    id: 1,
    title: 'Residential Construction',
    anchor: 'residential-construction',
    description: 'Custom-built homes designed with care, quality, and Austin\'s unique character in mind. We create dream homes that reflect your lifestyle and values.',
    icon: 'HomeIcon',
    features: [
      'Custom home design and planning',
      'Energy-efficient construction',
      'Premium materials and finishes',
      'Timeline management',
      'Quality assurance'
    ]
  },
  {
    id: 2,
    title: 'Commercial Buildings',
    anchor: 'commercial-buildings',
    description: 'Smart, scalable commercial spaces that support growth and reflect your business values. From offices to retail spaces, we build for success.',
    icon: 'BuildingIcon',
    features: [
      'Office and retail construction',
      'Industrial facilities',
      'Sustainable building practices',
      'Building code compliance',
      'Project management'
    ]
  },
  {
    id: 3,
    title: 'Renovation & Remodeling',
    anchor: 'renovation-remodeling',
    description: 'Transform existing spaces with modern upgrades, improved function, and fresh appeal. We breathe new life into your current property.',
    icon: 'WrenchIcon',
    features: [
      'Kitchen and bathroom remodels',
      'Whole house renovations',
      'Structural modifications',
      'Interior and exterior updates',
      'Permit assistance'
    ]
  },
  {
    id: 4,
    title: 'Project Management',
    anchor: 'project-management',
    description: 'Comprehensive project oversight ensuring your construction project stays on track, within budget, and meets all quality standards.',
    icon: 'ClipboardIcon',
    features: [
      'Timeline coordination',
      'Budget management',
      'Subcontractor coordination',
      'Quality control',
      'Communication management'
    ]
  },
  {
    id: 5,
    title: 'Design & Planning',
    anchor: 'design-planning',
    description: 'Professional architectural design and planning services to ensure your project starts with a solid foundation and clear vision.',
    icon: 'PencilIcon',
    features: [
      'Architectural design',
      'Construction drawings',
      'Permit applications',
      'Material selection',
      '3D modeling'
    ]
  },
  {
    id: 6,
    title: 'Maintenance Services',
    anchor: 'maintenance-services',
    description: 'Ongoing maintenance and repair services to keep your property in excellent condition and preserve your investment.',
    icon: 'ToolIcon',
    features: [
      'Preventive maintenance',
      'Emergency repairs',
      'Seasonal inspections',
      'Warranty service',
      'Maintenance plans'
    ]
  }
]

const process = [
  {
    title: 'Consultation',
    description: 'We meet to understand your vision, requirements, and budget for the project.'
  },
  {
    title: 'Planning',
    description: 'Our team creates detailed plans, timelines, and cost estimates for your approval.'
  },
  {
    title: 'Construction',
    description: 'We execute the project with precision, keeping you updated throughout the process.'
  },
  {
    title: 'Completion',
    description: 'Final inspection and handover, ensuring everything meets our quality standards.'
  }
]

// Icon components
const HomeIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>`
}

const BuildingIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>`
}

const WrenchIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`
}

const ClipboardIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>`
}

const PencilIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>`
}

const ToolIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`
}
</script>
