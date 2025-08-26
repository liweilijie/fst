<template>
  <div>
    <HeroSection />
    <FeaturesSection />
    <AboutSection />
    <ServicesPreview />
    <ProjectsPreview />
    <TestimonialsSection />
    <CtaBanner />
  </div>
</template>

<script setup>
useHead({
  title: 'Brikly Construction - Building Your Dreams to Reality',
  meta: [
    { name: 'description', content: 'Professional construction services in Austin, Texas. Custom homes, commercial buildings, and renovations built to last.' },
    { property: 'og:title', content: 'Brikly Construction - Building Your Dreams to Reality' },
    { property: 'og:description', content: 'Professional construction services in Austin, Texas. Custom homes, commercial buildings, and renovations built to last.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Brikly Construction - Building Your Dreams to Reality' },
    { name: 'twitter:description', content: 'Professional construction services in Austin, Texas. Custom homes, commercial buildings, and renovations built to last.' }
  ]
})
</script>
