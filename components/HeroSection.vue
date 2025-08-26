<template>
  <section class="relative text-white overflow-hidden">
    <div class="container-custom relative z-10">
      <div class="section-padding">
        <div class="max-w-4xl mx-auto text-center space-y-8">
          <!-- Experience Badge -->
          <div class="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <span class="text-sm font-medium text-white/90">{{ $t('home.hero.experience') }}</span>
          </div>

          <!-- Main Headline -->
          <h1 class="heading-xl text-white">
            {{ $t('home.hero.title') }}
          </h1>

          <!-- Description -->
          <p class="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {{ $t('home.hero.description') }}
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button class="btn-primary text-lg px-8 py-4">
              {{ $t('home.hero.enquireNow') }}
            </button>
            <NuxtLink 
              :to="localePath('/projects')" 
              class="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-brand-dark"
            >
              {{ $t('home.hero.viewOurWork') }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Decorative Elements -->
    <div class="absolute bottom-0 left-0 w-32 h-32 bg-accent-button/20 rounded-full blur-3xl"></div>
    <div class="absolute top-20 right-20 w-24 h-24 bg-secondary-500/20 rounded-full blur-2xl"></div>
  </section>
</template>

<script setup>
// Get i18n composables
const localePath = useLocalePath()
</script>

<style scoped>
.bg-pattern {
  background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}
</style>
