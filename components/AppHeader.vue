<template>
  <header class="relative z-20 bg-brand-dark/90 backdrop-blur-sm border-b border-white/10">
    <div class="container-custom">
      <div class="flex items-center justify-between py-4">
        <!-- Logo -->
        <div class="flex items-center">
          <NuxtLink to="/" class="flex items-center hover:opacity-80 transition-opacity duration-200">
            <img 
              src="/images/logo.svg" 
              alt="Brikly Construction" 
              class="h-8 w-auto"
            />
          </NuxtLink>
        </div>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center space-x-8">
          <NuxtLink 
            to="/" 
            class="text-white hover:text-accent-button transition-colors duration-200 font-medium"
            active-class="text-accent-button border-b-2 border-accent-button pb-1"
          >
            Home
          </NuxtLink>
          <NuxtLink 
            to="/about" 
            class="text-white hover:text-accent-button transition-colors duration-200 font-medium"
            active-class="text-accent-button border-b-2 border-accent-button pb-1"
          >
            About
          </NuxtLink>
          <NuxtLink 
            to="/services" 
            class="text-white hover:text-accent-button transition-colors duration-200 font-medium"
            active-class="text-accent-button border-b-2 border-accent-button pb-1"
          >
            Services
          </NuxtLink>
          <NuxtLink 
            to="/projects" 
            class="text-white hover:text-accent-button transition-colors duration-200 font-medium"
            active-class="text-accent-button border-b-2 border-accent-button pb-1"
          >
            Projects
          </NuxtLink>
          <NuxtLink 
            to="/blogs" 
            class="text-white hover:text-accent-button transition-colors duration-200 font-medium"
            active-class="text-accent-button border-b-2 border-accent-button pb-1"
          >
            Blogs
          </NuxtLink>
          <NuxtLink 
            to="/contact" 
            class="text-white hover:text-accent-button transition-colors duration-200 font-medium"
            active-class="text-accent-button border-b-2 border-accent-button pb-1"
          >
            Contact
          </NuxtLink>
        </nav>

        <!-- CTA Button -->
        <button class="btn-primary hidden md:inline-flex">
          Get in Touch
        </button>

        <!-- Mobile Menu Button -->
        <button 
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="md:hidden text-white hover:text-accent-button transition-colors duration-200"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

      <!-- Mobile Navigation -->
      <div 
        v-show="isMobileMenuOpen" 
        class="md:hidden border-t border-white/10 bg-brand-dark/95 backdrop-blur-sm"
      >
        <div class="py-4 space-y-4">
          <NuxtLink 
            to="/" 
            class="block text-white hover:text-accent-button transition-colors duration-200 font-medium py-2"
            active-class="text-accent-button"
            @click="isMobileMenuOpen = false"
          >
            Home
          </NuxtLink>
          <NuxtLink 
            to="/about" 
            class="block text-white hover:text-accent-button transition-colors duration-200 font-medium py-2"
            active-class="text-accent-button"
            @click="isMobileMenuOpen = false"
          >
            About
          </NuxtLink>
          <NuxtLink 
            to="/services" 
            class="block text-white hover:text-accent-button transition-colors duration-200 font-medium py-2"
            active-class="text-accent-button"
            @click="isMobileMenuOpen = false"
          >
            Services
          </NuxtLink>
          <NuxtLink 
            to="/projects" 
            class="block text-white hover:text-accent-button transition-colors duration-200 font-medium py-2"
            active-class="text-accent-button"
            @click="isMobileMenuOpen = false"
          >
            Projects
          </NuxtLink>
          <NuxtLink 
            to="/blogs" 
            class="block text-white hover:text-accent-button transition-colors duration-200 font-medium py-2"
            active-class="text-accent-button"
            @click="isMobileMenuOpen = false"
          >
            Blogs
          </NuxtLink>
          <NuxtLink 
            to="/contact" 
            class="block text-white hover:text-accent-button transition-colors duration-200 font-medium py-2"
            active-class="text-accent-button"
            @click="isMobileMenuOpen = false"
          >
            Contact
          </NuxtLink>
          <button class="btn-primary w-full mt-4">
            Get in Touch
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
const isMobileMenuOpen = ref(false)
</script>
