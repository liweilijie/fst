<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <!-- Custom Header -->
    <header class="bg-brand-dark/95 backdrop-blur-sm border-b border-white/10">
      <div class="container-custom">
        <div class="flex items-center justify-between py-4">
          <!-- Logo -->
          <div class="flex items-center">
            <NuxtLink to="/" class="flex items-center hover:opacity-80 transition-opacity duration-200">
              <img src="/images/logo.svg" alt="Brikly Construction" class="h-8 w-auto">
            </NuxtLink>
          </div>
          
          <!-- Navigation -->
          <nav class="hidden md:flex items-center space-x-8">
            <NuxtLink :to="localePath('/')" class="text-white hover:text-accent-button transition-colors duration-200 font-medium">{{ $t('nav.home') }}</NuxtLink>
            <NuxtLink :to="localePath('/about')" class="text-white hover:text-accent-button transition-colors duration-200 font-medium">{{ $t('nav.about') }}</NuxtLink>
            <NuxtLink :to="localePath('/services')" class="text-white hover:text-accent-button transition-colors duration-200 font-medium">{{ $t('nav.services') }}</NuxtLink>
            <NuxtLink :to="localePath('/projects')" class="text-white hover:text-accent-button transition-colors duration-200 font-medium">{{ $t('nav.projects') }}</NuxtLink>
            <NuxtLink :to="localePath('/blogs')" class="text-accent-button border-b-2 border-accent-button pb-1 text-white hover:text-accent-button transition-colors duration-200 font-medium">{{ $t('nav.blogs') }}</NuxtLink>
            <NuxtLink :to="localePath('/contact')" class="text-white hover:text-accent-button transition-colors duration-200 font-medium">{{ $t('nav.contact') }}</NuxtLink>
          </nav>
          
          <!-- CTA Button -->
          <button class="btn-primary hidden md:inline-flex">{{ $t('common.getInTouch') }}</button>
          
          <!-- Mobile Menu Button -->
          <button class="md:hidden text-white hover:text-accent-button transition-colors duration-200">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="relative z-10">
      

    <!-- Loading State -->
    <div v-if="pending" class="flex items-center justify-center py-20">
      <div class="text-center">
        <div class="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent"></div>
        <p class="mt-4 text-gray-600">{{ $t('blog.loadingArticle') }}</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="flex items-center justify-center py-20">
      <div class="text-center">
        <div class="text-red-500 text-6xl mb-4">⚠️</div>
        <h3 class="text-xl font-semibold text-gray-800 mb-2">{{ $t('blog.errorLoading') }}</h3>
        <p class="text-gray-600 mb-4">{{ error.message }}</p>
        <NuxtLink :to="localePath('/blogs')" class="btn-primary">{{ $t('blog.backToBlogs') }}</NuxtLink>
      </div>
    </div>

    <!-- Article Content -->
    <div v-else-if="post" class="container-custom py-12">
      <div class="max-w-4xl mx-auto">
        <!-- Back Button -->
        <NuxtLink :to="localePath('/blogs')" class="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          {{ $t('blog.backToBlogs') }}
        </NuxtLink>

        <!-- Article Header -->
        <header class="mb-12">
          <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{{ post.title }}</h1>
          <div class="flex items-center text-gray-600 mb-6">
            <span class="mr-6">{{ formatDate(post.date) }}</span>
            <span v-if="getAuthorName(post.author)">{{ $t('blog.by') }} {{ getAuthorName(post.author) }}</span>
          </div>
        </header>

        <!-- Featured Image - Removed since not needed -->

        <!-- Article Content -->
        <div class="prose prose-lg max-w-none">
          <div v-if="post.excerpt" class="text-xl text-gray-600 mb-8 italic">
            {{ getExcerpt(post.excerpt, post.content) }}
          </div>
          
                             <div v-if="post.content" v-html="renderHtml(post.content)"></div>
        </div>
      </div>
    </div>

    <!-- Not Found -->
    <div v-else class="flex items-center justify-center py-20">
      <div class="text-center">
        <div class="text-gray-400 text-6xl mb-4">📝</div>
        <h3 class="text-xl font-semibold text-gray-800 mb-2">{{ $t('blog.articleNotFound') }}</h3>
        <p class="text-gray-600 mb-4">{{ $t('blog.articleNotFoundDesc') }}</p>
        <NuxtLink :to="localePath('/blogs')" class="btn-primary">{{ $t('blog.backToBlogs') }}</NuxtLink>
      </div>
    </div>
    </main>

    <!-- Custom Footer -->
    <footer class="bg-brand-dark/95 backdrop-blur-sm text-white">
      <div class="container-custom py-16">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Company Info -->
          <div class="space-y-4">
            <div class="flex items-center">
              <NuxtLink to="/" class="flex items-center hover:opacity-80 transition-opacity duration-200">
                <img src="/images/logo.svg" alt="Brikly Construction" class="h-8 w-auto">
              </NuxtLink>
            </div>
            <p class="text-gray-300 leading-relaxed">{{ $t('footer.companyDesc') }}</p>
          </div>
          
          <!-- Services -->
          <div class="space-y-4">
            <h3 class="text-lg font-semibold">{{ $t('footer.services') }}</h3>
            <ul class="space-y-2 text-gray-300">
              <li><NuxtLink :to="localePath('/services')" class="hover:text-accent-button transition-colors">{{ $t('footer.customHomes') }}</NuxtLink></li>
              <li><NuxtLink :to="localePath('/services')" class="hover:text-accent-button transition-colors">{{ $t('footer.commercialBuildings') }}</NuxtLink></li>
              <li><NuxtLink :to="localePath('/services')" class="hover:text-accent-button transition-colors">{{ $t('footer.renovations') }}</NuxtLink></li>
            </ul>
          </div>
          
          <!-- Contact -->
          <div class="space-y-4">
            <h3 class="text-lg font-semibold">{{ $t('footer.contact') }}</h3>
            <div class="space-y-3 text-gray-300">
              <div class="flex items-center space-x-3">
                <svg class="w-5 h-5 text-accent-button flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span>+1 (512) 555-0123</span>
              </div>
              <div class="flex items-center space-x-3">
                <svg class="w-5 h-5 text-accent-button flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <span>info@brikly.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Bottom Bar -->
        <div class="border-t border-white/10 py-6 mt-8">
          <div class="text-center">
            <p class="text-gray-400 text-sm">{{ $t('footer.copyright') }}</p>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
// Use custom layout without background image
definePageMeta({
  layout: false
})

// Get i18n composables
const localePath = useLocalePath()

console.log('🔍 blog-[slug].vue script setup started')

// Get the slug from the route
const route = useRoute()
const slug = route.params.slug

console.log('📍 Route params:', route.params)
console.log('🔑 Slug from route:', slug)

       // Use WordPress utilities
       const { formatDate, getExcerpt, renderHtml, getFeaturedImage, getAuthorName } = useWordPressUtils()

// Fetch post data directly
const data = ref(null)
const pending = ref(true)
const error = ref(null)

// Extract post from response - define this BEFORE useHead
const post = computed(() => {
  const extractedPost = data.value?.data?.post || null
  console.log('📋 Extracted post:', extractedPost)
  return extractedPost
})

// Set page meta - now post is defined
useHead({
  title: computed(() => post.value ? `${post.value.title} - Brikly Construction` : 'Blog Article - Brikly Construction'),
  meta: [
    { name: 'description', content: computed(() => post.value?.excerpt || 'Read our latest construction insights and tips.') }
  ]
})

const fetchPost = async () => {
  try {
    pending.value = true
    error.value = null
    console.log('📥 Fetching post with slug:', slug)
    
    const response = await fetch('http://theodore.test/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: `
          query GetPost($slug: ID!) {
            post(id: $slug, idType: SLUG) {
              id
              title
              slug
              excerpt
              content
              date
              author {
                node {
                  name
                }
              }
              featuredImage {
                node {
                  sourceUrl
                  altText
                }
              }
            }
          }
        `,
        variables: {
          slug: slug
        }
      })
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const result = await response.json()
    console.log('✅ WordPress response:', result)
    
    if (result.errors) {
      throw new Error(`GraphQL errors: ${result.errors.map(e => e.message).join(', ')}`)
    }
    
    data.value = result
  } catch (err) {
    console.error('❌ Error fetching post:', err)
    error.value = err
  } finally {
    pending.value = false
  }
}

// Fetch on mount
onMounted(() => {
  fetchPost()
})
</script>

<style scoped>
.btn-primary {
  @apply inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200;
}
</style>
