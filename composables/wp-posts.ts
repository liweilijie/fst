// WordPress posts composable
// Handles all post-related operations with fallback to demo data

import { DEMO_POSTS, DEMO_POST } from '~/utils/demo-data'

export const useWordPressPosts = () => {
  console.log('📚 useWordPressPosts initialized')
  
  const { query, isAvailable } = useWordPress()
  const { getPosts, getPost } = useWordPressQueries()
  
  console.log('🔗 WordPress composables connected')
  console.log('📊 isAvailable value:', isAvailable.value)
  
  // Get all posts with fallback
  const fetchPosts = async (first = 100, after?: string) => {
    console.log('🔄 fetchPosts called with:', { first, after })
    console.log('🔍 Checking WordPress availability...')
    
    try {
      // Always try WordPress first, regardless of isAvailable check
      console.log('✅ Attempting WordPress GraphQL query...')
      const response = await query(getPosts, { first, after })
      console.log('🎉 WordPress query successful:', response)
      return response
    } catch (error) {
      console.warn('⚠️ WordPress GraphQL failed, using demo data:', error)
      console.log('📋 Returning demo posts as fallback')
      return {
        data: {
          posts: {
            nodes: DEMO_POSTS
          }
        }
      }
    }
  }
  
  // Get single post by slug with fallback
  const fetchPost = async (slug: string) => {
    try {
      if (!isAvailable.value) {
        console.warn('WordPress not available, using demo data')
        const demoPost = DEMO_POSTS.find(post => post.slug === slug)
        return {
          data: {
            post: demoPost || DEMO_POST
          }
        }
      }
      
      const response = await query(getPost, { slug })
      return response
    } catch (error) {
      console.warn('WordPress GraphQL failed, using demo data:', error)
      const demoPost = DEMO_POSTS.find(post => post.slug === slug)
      return {
        data: {
          post: demoPost || DEMO_POST
        }
      }
    }
  }
  
  // Get posts by category
  const fetchPostsByCategory = async (categorySlug: string, first = 100) => {
    try {
      if (!isAvailable.value) {
        console.warn('WordPress not available, using demo data')
        return {
          data: {
            posts: {
              nodes: DEMO_POSTS.filter(post => 
                post.categories?.nodes?.some((cat: any) => cat.slug === categorySlug)
              )
            }
          }
        }
      }
      
      const { getPostsByCategory } = useWordPressQueries()
      const response = await query(getPostsByCategory, { categorySlug, first })
      return response
    } catch (error) {
      console.warn('WordPress GraphQL failed, using demo data:', error)
      return {
        data: {
          posts: {
            nodes: DEMO_POSTS.filter(post => 
              post.categories?.nodes?.some((cat: any) => cat.slug === categorySlug)
            )
          }
        }
      }
    }
  }
  
  // Get posts with useFetch integration
  const usePosts = (first = 100, after?: string) => {
    console.log('🎯 usePosts called with:', { first, after })
    
    // Use a simpler approach without useFetch for now
    const data = ref<any>(null)
    const pending = ref(true)
    const error = ref<any>(null)
    
    const refresh = async () => {
      try {
        pending.value = true
        error.value = null
        console.log('🔄 Manually fetching posts...')
        
        // Force check WordPress availability
        const { isAvailable } = useWordPress()
        console.log('🔍 WordPress availability check:', isAvailable.value)
        
        const response = await fetchPosts(first, after)
        console.log('✅ Posts fetched successfully:', response)
        data.value = response
      } catch (err) {
        console.error('❌ Error fetching posts:', err)
        error.value = err
      } finally {
        pending.value = false
      }
    }
    
    // Initial fetch with delay to ensure runtime config is loaded
    onMounted(() => {
      setTimeout(() => {
        refresh()
      }, 100)
    })
    
    return {
      data,
      pending,
      error,
      refresh
    }
  }
  
  // Get single post with useFetch integration
  const usePost = (slug: string) => {
    console.log('🎯 usePost called with slug:', slug)
    
    const result = useFetch(
      () => `api:wordpress:post:${slug}`,
      {
        query: () => {
          console.log('🔄 usePost query function called for slug:', slug)
          return fetchPost(slug)
        },
        server: false,
        lazy: true,
        transform: (response) => {
          console.log('🔄 usePost transform called with:', response)
          return response
        }
      }
    )
    
    console.log('📊 usePost result:', result)
    return result
  }
  
  return {
    fetchPosts,
    fetchPost,
    fetchPostsByCategory,
    usePosts,
    usePost,
    isAvailable
  }
}
