<template>
  <div>
    <!-- Hero Banner -->
    <section class="bg-gradient-to-r from-dark-800 to-dark-700 text-white section-padding">
      <div class="container-custom text-center">
        <h1 class="heading-xl mb-6">Our Projects</h1>
        <p class="text-xl text-gray-300 max-w-3xl mx-auto">
          Explore our portfolio of completed projects, showcasing our expertise in construction and design.
        </p>
      </div>
    </section>

    <!-- Filters -->
    <section class="section-padding bg-white border-b">
      <div class="container-custom">
        <div class="flex flex-wrap justify-center gap-4">
          <button 
            v-for="filter in filters" 
            :key="filter.value"
            @click="activeFilter = filter.value"
            :class="[
              'px-6 py-3 rounded-lg font-medium transition-colors duration-200',
              activeFilter === filter.value
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            ]"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>
    </section>

    <!-- Projects Grid -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="project in filteredProjects" 
            :key="project.id"
            class="card group hover:shadow-lg transition-all duration-300 cursor-pointer"
            @click="navigateToProject(project.slug)"
          >
            <!-- Project Image -->
            <div class="aspect-[4/3] bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
              <div class="w-full h-full flex items-center justify-center">
                <svg class="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </div>
            
            <!-- Project Content -->
            <div class="p-6">
              <h3 class="heading-md text-dark-800 mb-2 group-hover:text-primary-600 transition-colors">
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
                  class="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full"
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

        <!-- Load More Button -->
        <div v-if="hasMoreProjects" class="text-center mt-12">
          <button class="btn-outline text-lg px-8 py-4">
            Load More Projects
          </button>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section-padding bg-primary-600 text-white">
      <div class="container-custom text-center">
        <h2 class="heading-lg text-white mb-6">Ready to Start Your Project?</h2>
        <p class="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          Let's discuss how we can bring your construction vision to life with our expertise and dedication.
        </p>
        <button class="btn-secondary text-lg px-8 py-4 bg-white text-primary-600 hover:bg-gray-50">
          Get in Touch
        </button>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Our Projects - Brikly Construction',
  meta: [
    { name: 'description', content: 'Browse Brikly Construction\'s portfolio of completed projects including residential, commercial, and renovation work.' }
  ]
})

const activeFilter = ref('all')
const hasMoreProjects = ref(true)

const filters = [
  { label: 'All Projects', value: 'all' },
  { label: 'Residential', value: 'residential' },
  { label: 'Commercial', value: 'commercial' },
  { label: 'Renovation', value: 'renovation' },
  { label: 'Completed', value: 'completed' },
  { label: 'Upcoming', value: 'upcoming' }
]

const projects = [
  {
    id: 1,
    title: 'Modern Downtown Office Complex',
    slug: 'modern-downtown-office-complex',
    description: 'A state-of-the-art commercial building featuring sustainable design and smart technology integration.',
    tags: ['Commercial', 'Office', 'Modern'],
    area: '25,000 sq ft',
    completion: '2024',
    category: 'commercial',
    status: 'completed'
  },
  {
    id: 2,
    title: 'Luxury Custom Home',
    slug: 'luxury-custom-home',
    description: 'Elegant residential construction with premium finishes and energy-efficient systems.',
    tags: ['Residential', 'Custom', 'Luxury'],
    area: '4,200 sq ft',
    completion: '2024',
    category: 'residential',
    status: 'completed'
  },
  {
    id: 3,
    title: 'Historic Building Renovation',
    slug: 'historic-building-renovation',
    description: 'Careful restoration of a century-old structure while preserving its architectural heritage.',
    tags: ['Renovation', 'Historic', 'Restoration'],
    area: '8,500 sq ft',
    completion: '2023',
    category: 'renovation',
    status: 'completed'
  },
  {
    id: 4,
    title: 'Sustainable Retail Center',
    slug: 'sustainable-retail-center',
    description: 'Green building practices meet modern retail design in this LEED-certified shopping center.',
    tags: ['Commercial', 'Retail', 'Sustainable'],
    area: '15,000 sq ft',
    completion: '2023',
    category: 'commercial',
    status: 'completed'
  },
  {
    id: 5,
    title: 'Contemporary Family Residence',
    slug: 'contemporary-family-residence',
    description: 'Modern family home with open floor plan and energy-efficient features.',
    tags: ['Residential', 'Contemporary', 'Family'],
    area: '3,800 sq ft',
    completion: '2023',
    category: 'residential',
    status: 'completed'
  },
  {
    id: 6,
    title: 'Kitchen & Bath Remodel',
    slug: 'kitchen-bath-remodel',
    description: 'Complete transformation of kitchen and bathroom spaces with modern amenities.',
    tags: ['Renovation', 'Kitchen', 'Bathroom'],
    area: '1,200 sq ft',
    completion: '2024',
    category: 'renovation',
    status: 'completed'
  }
]

const filteredProjects = computed(() => {
  if (activeFilter.value === 'all') {
    return projects
  }
  
  if (activeFilter.value === 'completed') {
    return projects.filter(p => p.status === 'completed')
  }
  
  if (activeFilter.value === 'upcoming') {
    return projects.filter(p => p.status === 'upcoming')
  }
  
  return projects.filter(p => p.category === activeFilter.value)
})

const navigateToProject = (slug) => {
  navigateTo(`/projects/${slug}`)
}
</script>
