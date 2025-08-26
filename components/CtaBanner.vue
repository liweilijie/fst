<template>
  <section class="section-padding bg-brand-dark text-white">
    <div class="container-custom">
      <div class="text-center max-w-4xl mx-auto">
        <h2 class="heading-lg text-white mb-6">
          {{ $t('cta.title') }}
        </h2>
        <p class="text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
          {{ $t('cta.description') }}
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button class="btn-secondary text-lg px-8 py-4 bg-white text-brand-dark hover:bg-gray-50">
            {{ $t('cta.enquireNow') }}
          </button>
          <button class="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-brand-dark">
            {{ $t('cta.scheduleConsultation') }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// CTA Banner component
</script>
