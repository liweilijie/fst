<template>
  <section class="section-padding bg-white">
    <div class="container-custom">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Content -->
        <div class="space-y-6">
          <h2 class="heading-lg text-brand-dark">
            Trusted Local Construction Partner in Austin.
          </h2>
          <p class="text-body text-gray-600">
            At Brikly, we're proud to serve Austin with reliable, high-quality construction services. From custom homes to commercial builds, our local expertise ensures every project is done right. We build with integrity, craftsmanship, and a commitment to your vision.
          </p>
          
          <!-- Stats -->
          <div class="grid grid-cols-3 gap-6 pt-6">
            <div v-for="stat in stats" :key="stat.label" class="text-center">
              <div class="text-3xl font-bold text-accent-button mb-2">
                {{ stat.value }}
              </div>
              <div class="text-sm text-gray-600">
                {{ stat.label }}
              </div>
            </div>
          </div>
        </div>

        <!-- Image -->
        <div class="relative">
          <div class="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-200">
            <img 
              src="/images/about.jpg" 
              alt="Brikly Construction team working" 
              class="w-full h-full object-cover"
              @error="$event.target.style.display = 'none'"
            />
            <!-- Placeholder when image fails to load -->
            <div class="w-full h-full flex items-center justify-center text-gray-500">
              <div class="text-center">
                <svg class="w-16 h-16 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <p class="text-sm">Construction Image</p>
              </div>
            </div>
          </div>
          
          <!-- Decorative Elements -->
          <div class="absolute -top-4 -right-4 w-24 h-24 bg-secondary-200 rounded-full opacity-60"></div>
          <div class="absolute -bottom-4 -left-4 w-16 h-16 bg-accent-button/20 rounded-full opacity-60"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const stats = [
  { value: '150+', label: 'Projects' },
  { value: 'Licensed & ISO Certified', label: 'Certifications' },
  { value: 'Experienced Team', label: 'Team' }
]
</script>
