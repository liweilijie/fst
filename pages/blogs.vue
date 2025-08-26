<template>
  <div>
    <!-- Hero Section -->
    <section class="relative bg-brand-dark text-white py-20">
      <div class="container-custom">
        <div class="text-center max-w-3xl mx-auto">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">
            Our Latest Insights
          </h1>
          <p class="text-xl text-gray-300 mb-8">
            Discover construction tips, industry trends, and project insights from our expert team
          </p>
        </div>
      </div>
    </section>

    <!-- Blogs Section -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">

        

        
        <!-- Content States -->
        <div v-if="pending" class="text-center py-12">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-accent-button"></div>
          <p class="mt-4 text-gray-600">Loading articles from WordPress...</p>
        </div>

        <div v-else-if="error" class="text-center py-12">
          <div class="text-red-500 text-6xl mb-4">⚠️</div>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Something went wrong</h3>
          <p class="text-gray-600 mb-4">{{ error.message }}</p>
          <button @click="fetchData" class="btn-primary">Try Again</button>
        </div>

        <div v-else-if="posts && posts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <article 
            v-for="post in posts" 
            :key="post.id"
            class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <!-- Featured Image -->
            <div class="aspect-video overflow-hidden">
              <img 
                :src="getFeaturedImage(post.featuredImage)" 
                :alt="post.title"
                class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />

            </div>

            <!-- Content -->
            <div class="p-6">
              <!-- Date -->
              <div class="text-sm text-gray-500 mb-3">
                {{ formatDate(post.date) }}
              </div>

              <!-- Title -->
              <h3 class="text-xl font-semibold text-gray-800 mb-3 line-clamp-2">
                {{ post.title }}
              </h3>

              <!-- Excerpt -->
              <div 
                v-if="post.excerpt"
                class="text-gray-600 mb-4 line-clamp-3"
              >
                {{ getExcerpt(post.excerpt, post.content) }}
              </div>

                               <!-- Read More Button -->
                 <NuxtLink 
                   :to="`/blog-${post.slug}`"
                   class="inline-flex items-center text-accent-button hover:text-accent-button font-medium transition-colors duration-200"
                   @click="handleReadMore(post)"
                 >
                   Read More
                   <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                   </svg>
                 </NuxtLink>
            </div>
          </article>
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-12">
          <div class="text-gray-400 text-6xl mb-4">📝</div>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">No articles found</h3>
          <p class="text-gray-600">Check back later for new content!</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// Set page meta
useHead({
  title: 'Blogs - Brikly Construction',
  meta: [
    { name: 'description', content: 'Read our latest construction insights, tips, and industry trends.' }
  ]
})

// Use WordPress composables
console.log('🚀 blogs.vue script setup started')
const { formatDate, getExcerpt, getFeaturedImage, getAuthorName, getCategoriesString } = useWordPressUtils()

// Fetch posts directly from WordPress
const data = ref(null)
const pending = ref(true)
const error = ref(null)

const fetchData = async () => {
  try {
    pending.value = true
    error.value = null
    console.log('📥 Fetching posts directly from WordPress...')
    
    const response = await fetch('http://theodore.test/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: `
          query GetPosts {
            posts(first: 10) {
              nodes {
                id
                title
                slug
                excerpt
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
          }
        `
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
    console.error('❌ Error fetching posts:', err)
    error.value = err
  } finally {
    pending.value = false
  }
}

// Fetch on mount
onMounted(() => {
  fetchData()
})

// Extract posts from response
const posts = computed(() => {
  const extractedPosts = data.value?.data?.posts?.nodes || []
  console.log('📋 Extracted posts:', extractedPosts.length, 'posts')
  console.log('📋 Posts data:', extractedPosts)
  
  // Log each post's slug for debugging
  extractedPosts.forEach((post, index) => {
    console.log(`📝 Post ${index + 1}:`, {
      title: post.title,
      slug: post.slug,
      fullUrl: `/blogs/${post.slug}`
    })
  })
  
  return extractedPosts
})

     // Handle Read More button click
     const handleReadMore = (post) => {
       console.log('🖱️ Read More clicked for post:', {
         title: post.title,
         slug: post.slug,
         targetUrl: `/blog-${post.slug}`
       })
       
       // Force navigation
       navigateTo(`/blog-${post.slug}`)
     }
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
