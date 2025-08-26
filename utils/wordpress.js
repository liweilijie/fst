// Import demo data for fallback
import { DEMO_POSTS, DEMO_POST, formatDemoDate } from './demo-data.js'

// WordPress GraphQL configuration
export const WORDPRESS_CONFIG = {
  // WordPress GraphQL endpoint - will be set from runtime config
  GRAPHQL_ENDPOINT: null,
  
  // Optional: Add authentication if needed
  // AUTH_TOKEN: process.env.WORDPRESS_AUTH_TOKEN,
  
  // Default query parameters
  DEFAULT_POSTS_PER_PAGE: 100,
  
  // Cache settings
  CACHE_DURATION: 5 * 60 * 1000, // 5 minutes
  
  // Enable demo mode when WordPress is not available
  USE_DEMO_DATA: false
}

// Common GraphQL queries
export const QUERIES = {
  // Get all posts
  GET_POSTS: `
    query GetPosts($first: Int = 100, $after: String) {
      posts(first: $first, after: $after, where: { orderby: { field: DATE, order: DESC } }) {
        nodes {
          id
          title
          slug
          date
          excerpt
          content
          featuredImage {
            node {
              sourceUrl
              altText
              mediaDetails {
                width
                height
              }
            }
          }
          author {
            node {
              name
              avatar {
                url
              }
            }
          }
          categories {
            nodes {
              name
              slug
            }
          }
          tags {
            nodes {
              name
              slug
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `,
  
    // Get single post by slug
  GET_POST: `
    query GetPost($slug: ID!) {
      post(id: $slug, idType: SLUG) {
        id
        title
        slug
        date
        content
        excerpt
        featuredImage {
          node {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
        }
        author {
          node {
            name
            avatar {
              url
            }
          }
        }
        categories {
          nodes {
            name
            slug
          }
        }
        tags {
          nodes {
            name
            slug
          }
        }
      }
    }
  `,
  
  // Get posts by category
  GET_POSTS_BY_CATEGORY: `
    query GetPostsByCategory($categorySlug: String!, $first: Int = 100) {
      posts(first: $first, where: { categoryName: $categorySlug, orderby: { field: DATE, order: DESC } }) {
        nodes {
          id
          title
          slug
          date
          excerpt
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
          author {
            node {
              name
            }
          }
        }
      }
    }
  `,
  
  // Get categories
  GET_CATEGORIES: `
    query GetCategories {
      categories(first: 100) {
        nodes {
          id
          name
          slug
          description
          count
        }
      }
    }
  `
}

// Helper function to make GraphQL requests
export async function fetchGraphQL(query, variables = {}) {
  try {
    // Get the GraphQL endpoint from runtime config
    const config = useRuntimeConfig()
    const graphqlEndpoint = config.public.wordpressGraphqlEndpoint
    
    if (!graphqlEndpoint) {
      throw new Error('WordPress GraphQL endpoint not configured')
    }
    
    const response = await fetch(graphqlEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Add authentication header if needed
        // ...(WORDPRESS_CONFIG.AUTH_TOKEN && { 'Authorization': `Bearer ${WORDPRESS_CONFIG.AUTH_TOKEN}` })
      },
      body: JSON.stringify({ query, variables })
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    
    if (data.errors) {
      throw new Error(`GraphQL errors: ${data.errors.map(e => e.message).join(', ')}`)
    }
    
    return data
  } catch (error) {
    console.error('GraphQL request failed:', error)
    throw error
  }
}

// Helper function to format WordPress date
export function formatWordPressDate(dateString) {
  if (!dateString) return ''
  
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Helper function to get excerpt without HTML tags
export function cleanExcerpt(excerpt) {
  if (!excerpt) return ''
  
  // Remove HTML tags and decode entities
  return excerpt
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .trim()
}

// Enhanced fetchGraphQL function with demo data fallback
export async function fetchGraphQLWithFallback(query, variables = {}) {
  try {
    // Try to fetch from WordPress first
    const response = await fetchGraphQL(query, variables)
    return response
  } catch (error) {
    console.warn('WordPress GraphQL failed, using demo data:', error.message)
    
    // Return demo data based on query type
    if (query.includes('GetPosts')) {
      return {
        data: {
          posts: {
            nodes: DEMO_POSTS
          }
        }
      }
    } else if (query.includes('GetPost')) {
      return {
        data: {
          post: DEMO_POST
        }
      }
    }
    
    throw error
  }
}

// Enhanced helper functions with demo data support
export function formatWordPressDateWithFallback(dateString) {
  if (!dateString) return ''
  
  try {
    return formatWordPressDate(dateString)
  } catch (error) {
    return formatDemoDate(dateString)
  }
}
