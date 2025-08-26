<template>
  <div>
    <!-- Project Hero -->
    <section class="bg-gradient-to-r from-dark-800 to-dark-700 text-white section-padding">
      <div class="container-custom">
        <div class="max-w-4xl">
          <div class="mb-6">
            <NuxtLink to="/projects" class="text-primary-300 hover:text-white transition-colors">
              ← Back to Projects
            </NuxtLink>
          </div>
          <h1 class="heading-xl mb-6">{{ project.title }}</h1>
          <p class="text-xl text-gray-300 mb-8">{{ project.description }}</p>
          
          <!-- Project Meta -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div class="text-2xl font-bold text-primary-400">{{ project.area }}</div>
              <div class="text-sm text-gray-400">Area</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-primary-400">{{ project.completion }}</div>
              <div class="text-sm text-gray-400">Completion</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-primary-400">{{ project.category }}</div>
              <div class="text-sm text-gray-400">Type</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-primary-400">{{ project.status }}</div>
              <div class="text-sm text-gray-400">Status</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Project Content -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <!-- Main Content -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Project Gallery -->
            <div>
              <h2 class="heading-lg text-dark-800 mb-6">Project Gallery</h2>
              <div class="aspect-[16/9] bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                <div class="text-center">
                  <svg class="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p class="text-gray-500">Project Images Coming Soon</p>
                </div>
              </div>
            </div>

            <!-- Project Description -->
            <div>
              <h2 class="heading-lg text-dark-800 mb-6">Project Overview</h2>
              <div class="prose prose-lg max-w-none">
                <p class="text-body text-gray-600 mb-6">
                  {{ project.longDescription }}
                </p>
                <p class="text-body text-gray-600">
                  This project showcases our commitment to quality construction and attention to detail. From the initial planning stages to final completion, every aspect was carefully managed to ensure the highest standards were met.
                </p>
              </div>
            </div>

            <!-- Project Highlights -->
            <div>
              <h2 class="heading-lg text-dark-800 mb-6">Project Highlights</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div v-for="highlight in project.highlights" :key="highlight" class="flex items-start">
                  <svg class="w-5 h-5 text-primary-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span class="text-gray-700">{{ highlight }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="space-y-8">
            <!-- Project Facts -->
            <div class="bg-gray-50 p-6 rounded-lg">
              <h3 class="heading-md text-dark-800 mb-4">Project Facts</h3>
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-gray-600">Project Type:</span>
                  <span class="font-medium">{{ project.category }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Location:</span>
                  <span class="font-medium">Austin, TX</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Timeline:</span>
                  <span class="font-medium">6 months</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Team Size:</span>
                  <span class="font-medium">12 members</span>
                </div>
              </div>
            </div>

            <!-- CTA -->
            <div class="bg-primary-600 text-white p-6 rounded-lg">
              <h3 class="heading-md text-white mb-4">Interested in Similar Work?</h3>
              <p class="text-primary-100 mb-6">
                Let's discuss how we can bring your construction vision to life.
              </p>
              <button class="btn-secondary w-full bg-white text-primary-600 hover:bg-gray-50">
                Get Quote
              </button>
            </div>

            <!-- Related Services -->
            <div>
              <h3 class="heading-md text-dark-800 mb-4">Related Services</h3>
              <div class="space-y-3">
                <NuxtLink 
                  v-for="service in relatedServices" 
                  :key="service.name"
                  :to="`/services#${service.anchor}`"
                  class="block text-primary-600 hover:text-primary-700 transition-colors"
                >
                  {{ service.name }}
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Projects -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="heading-lg text-dark-800 mb-4">More Projects</h2>
          <p class="text-body text-gray-600">
            Explore other projects that showcase our expertise and craftsmanship.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div 
            v-for="relatedProject in relatedProjects" 
            :key="relatedProject.id"
            class="card group hover:shadow-lg transition-all duration-300 cursor-pointer"
            @click="navigateToProject(relatedProject.slug)"
          >
            <div class="aspect-[4/3] bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
              <div class="w-full h-full flex items-center justify-center">
                <svg class="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </div>
            
            <div class="p-6">
              <h3 class="heading-md text-dark-800 mb-2 group-hover:text-primary-600 transition-colors">
                {{ relatedProject.title }}
              </h3>
              <p class="text-gray-600 mb-4">{{ relatedProject.description }}</p>
              <div class="flex items-center justify-between text-sm text-gray-500">
                <span>{{ relatedProject.area }}</span>
                <span>{{ relatedProject.completion }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const route = useRoute()
const slug = route.params.slug

useHead({
  title: `Project Details - Brikly Construction`,
  meta: [
    { name: 'description', content: 'View detailed information about this construction project completed by Brikly Construction.' }
  ]
})

// Mock project data - in a real app, this would come from an API
const project = {
  title: 'Modern Downtown Office Complex',
  description: 'A state-of-the-art commercial building featuring sustainable design and smart technology integration.',
  longDescription: 'This modern office complex represents the future of workplace design, combining cutting-edge technology with sustainable building practices. The project involved the construction of a 25,000 square foot commercial building in the heart of downtown Austin, featuring open-concept workspaces, state-of-the-art conference facilities, and energy-efficient systems.',
  area: '25,000 sq ft',
  completion: '2024',
  category: 'Commercial',
  status: 'Completed',
  highlights: [
    'LEED Gold certification',
    'Smart building technology integration',
    'Sustainable materials throughout',
    'Advanced HVAC systems',
    'Natural lighting optimization',
    'Green roof installation',
    'Electric vehicle charging stations',
    'Bike storage facilities'
  ]
}

const relatedServices = [
  { name: 'Commercial Buildings', anchor: 'commercial-buildings' },
  { name: 'Project Management', anchor: 'project-management' },
  { name: 'Design & Planning', anchor: 'design-planning' }
]

const relatedProjects = [
  {
    id: 2,
    title: 'Luxury Custom Home',
    slug: 'luxury-custom-home',
    description: 'Elegant residential construction with premium finishes and energy-efficient systems.',
    area: '4,200 sq ft',
    completion: '2024'
  },
  {
    id: 3,
    title: 'Historic Building Renovation',
    slug: 'historic-building-renovation',
    description: 'Careful restoration of a century-old structure while preserving its architectural heritage.',
    area: '8,500 sq ft',
    completion: '2023'
  }
]

const navigateToProject = (projectSlug) => {
  navigateTo(`/projects/${projectSlug}`)
}
</script>
