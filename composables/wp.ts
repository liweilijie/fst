// WordPress GraphQL core composable
// Provides centralized WordPress GraphQL functionality with SSR awareness

export const useWordPress = () => {
  const config = useRuntimeConfig()
  
  console.log('🔧 useWordPress initialized')
  console.log('📋 Runtime config:', config)
  console.log('🌐 WordPress endpoint:', config.public.wordpressGraphqlEndpoint)
  
  // WordPress GraphQL configuration
  const wpConfig = computed(() => {
    const endpoint = config.public.wordpressGraphqlEndpoint
    console.log('⚙️ wpConfig computed - endpoint:', endpoint)
    return {
      endpoint,
      defaultPostsPerPage: 100,
      cacheDuration: 5 * 60 * 1000, // 5 minutes
    }
  })
  
  // Core GraphQL query function
  const query = async (queryString: string, variables: Record<string, any> = {}) => {
    try {
      const endpoint = wpConfig.value.endpoint
      console.log('🚀 Starting GraphQL query to:', endpoint)
      console.log('📝 Query:', queryString.substring(0, 100) + '...')
      console.log('🔢 Variables:', variables)
      
      if (!endpoint) {
        console.error('❌ No WordPress endpoint configured')
        throw new Error('WordPress GraphQL endpoint not configured')
      }
      
      const response = await $fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: {
          query: queryString,
          variables
        }
      })
      
      console.log('✅ GraphQL response received:', response)
      
      if ((response as any).errors) {
        console.error('❌ GraphQL errors:', (response as any).errors)
        throw new Error(`GraphQL errors: ${(response as any).errors.map((e: any) => e.message).join(', ')}`)
      }
      
      return response
    } catch (error) {
      console.error('❌ WordPress GraphQL query failed:', error)
      throw error
    }
  }
  
  // Check if WordPress is available
  const isAvailable = computed(() => {
    const available = !!wpConfig.value.endpoint
    console.log('🔍 WordPress available check:', available, 'endpoint:', wpConfig.value.endpoint)
    return available
  })
  
  console.log('🎯 useWordPress setup complete')
  
  return {
    config: wpConfig,
    query,
    isAvailable
  }
}
