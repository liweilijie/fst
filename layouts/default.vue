<template>
  <div class="min-h-screen relative">
    <!-- Background Image for entire layout -->
    <div class="fixed inset-0 -z-10">
      <img 
        src="/images/home.jpg" 
        alt="Modern construction building" 
        class="w-full h-full object-cover"
      />
      <!-- Dark Overlay -->
      <div class="absolute inset-0 bg-brand-dark/70"></div>
    </div>
    
    <AppHeader />
    <main class="relative z-10">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
// Default layout component
</script>
