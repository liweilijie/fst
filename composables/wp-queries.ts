// WordPress GraphQL queries composable
// Centralized location for all GraphQL queries

export const useWordPressQueries = () => {
  // Get all posts with pagination
  const getPosts = `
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
  `
  
  // Get single post by slug
  const getPost = `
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
  `
  
  // Get posts by category
  const getPostsByCategory = `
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
  `
  
  // Get all categories
  const getCategories = `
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
  
  // Get all tags
  const getTags = `
    query GetTags {
      tags(first: 100) {
        nodes {
          id
          name
          slug
          count
        }
      }
    }
  `
  
  return {
    getPosts,
    getPost,
    getPostsByCategory,
    getCategories,
    getTags
  }
}
