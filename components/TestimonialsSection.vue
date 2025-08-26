<template>
  <section class="section-padding bg-gray-50">
    <div class="container-custom">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="heading-lg text-brand-dark mb-6">
          What Our Clients Say
        </h2>
        <p class="text-body text-gray-600 max-w-3xl mx-auto">
          Don't just take our word for it. Here's what our satisfied clients have to say about their experience with Brikly.
        </p>
      </div>

      <!-- Testimonials Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="testimonial in testimonials" 
          :key="testimonial.id"
          class="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow duration-300"
        >
          <!-- Quote Icon -->
          <div class="w-12 h-12 bg-accent-button/10 rounded-full flex items-center justify-center mb-6">
            <svg class="w-6 h-6 text-accent-button" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          <!-- Testimonial Content -->
          <blockquote class="text-gray-700 mb-6 italic">
            "{{ testimonial.quote }}"
          </blockquote>

          <!-- Client Info -->
          <div class="flex items-center">
            <div class="w-12 h-12 bg-accent-button/20 rounded-full flex items-center justify-center mr-4">
              <span class="text-accent-buttonText font-semibold text-lg">
                {{ testimonial.client.name.charAt(0) }}
              </span>
            </div>
            <div>
              <div class="font-semibold text-brand-dark">
                {{ testimonial.client.name }}
              </div>
              <div class="text-sm text-gray-600">
                {{ testimonial.client.title }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const testimonials = [
  {
    id: 1,
    quote: "It turned our dream home into reality. The attention to detail and craftsmanship were truly outstanding.",
    client: {
      name: "Martin Roberts",
      title: "Residential Construction"
    }
  },
  {
    id: 2,
    quote: "Professional, punctual, and reliable — Brikly delivered our office space on time and beyond expectations.",
    client: {
      name: "Emily Blunt",
      title: "Commercial Project"
    }
  },
  {
    id: 3,
    quote: "From the first consultation to the final handover, Brikly made the process smooth and stress-free.",
    client: {
      name: "Sarah Johnson",
      title: "Renovation"
    }
  }
]
</script>
