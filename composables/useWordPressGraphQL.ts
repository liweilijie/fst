import { useRuntimeConfig } from '#app'

export interface GraphQLResponse<T = any> {
  data?: T
  errors?: Array<{
    message: string
    locations?: Array<{
      line: number
      column: number
    }>
    path?: string[]
  }>
}

export interface GraphQLRequestOptions {
  query: string
  variables?: Record<string, any>
  locale?: string
  headers?: Record<string, string>
}

export class WordPressGraphQLClient {
  private endpoint: string
  private defaultHeaders: Record<string, string>

  constructor(endpoint: string) {
    this.endpoint = endpoint
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    }
  }

  /**
   * 执行 GraphQL 查询
   */
  async query<T = any>(options: GraphQLRequestOptions): Promise<GraphQLResponse<T>> {
    try {
      const { query, variables = {}, locale, headers = {} } = options
      
      // 构建请求头
      const requestHeaders = {
        ...this.defaultHeaders,
        ...headers,
      }

      // 如果指定了语言，添加到请求头中
      if (locale) {
        requestHeaders['Accept-Language'] = locale
      }

      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: requestHeaders,
        body: JSON.stringify({
          query,
          variables,
        }),
      })

      if (!response.ok) {
        throw new Error(`GraphQL request failed: ${response.status} ${response.statusText}`)
      }

      const result: GraphQLResponse<T> = await response.json()

      if (result.errors && result.errors.length > 0) {
        console.error('GraphQL errors:', result.errors)
        throw new Error(`GraphQL errors: ${result.errors.map(e => e.message).join(', ')}`)
      }

      return result
    } catch (error) {
      console.error('GraphQL query error:', error)
      throw error
    }
  }

  /**
   * 获取所有文章（支持分页和语言）
   */
  async getPosts(options: {
    first?: number
    after?: string
    locale?: string
    categorySlug?: string
    search?: string
  } = {}) {
    const { first = 10, after, locale, categorySlug, search } = options

    let query = `
      query GetPosts($first: Int!, $after: String, $categorySlug: String, $search: String) {
        posts(
          first: $first
          after: $after
          where: {
            ${categorySlug ? 'categoryName: $categorySlug,' : ''}
            ${search ? 'search: $search,' : ''}
            orderby: { field: DATE, order: DESC }
          }
        ) {
          pageInfo {
            hasNextPage
            hasPreviousPage
            startCursor
            endCursor
          }
          edges {
            cursor
            node {
              id
              databaseId
              title
              slug
              excerpt
              content
              date
              modified
              featuredImage {
                node {
                  id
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
                  id
                  name
                  slug
                  avatar {
                    url
                  }
                }
              }
              categories {
                nodes {
                  id
                  name
                  slug
                }
              }
              tags {
                nodes {
                  id
                  name
                  slug
                }
              }
            }
          }
        }
      }
    `

    const variables: Record<string, any> = {
      first,
      after,
    }

    if (categorySlug) variables.categorySlug = categorySlug
    if (search) variables.search = search

    return this.query<{
      posts: {
        pageInfo: {
          hasNextPage: boolean
          hasPreviousPage: boolean
          startCursor: string
          endCursor: string
        }
        edges: Array<{
          cursor: string
          node: {
            id: string
            databaseId: number
            title: string
            slug: string
            excerpt: string
            content: string
            date: string
            modified: string
            featuredImage?: {
              node: {
                id: string
                sourceUrl: string
                altText: string
                mediaDetails: {
                  width: number
                  height: number
                }
              }
            }
            author: {
              node: {
                id: string
                name: string
                slug: string
                avatar: {
                  url: string
                }
              }
            }
            categories: {
              nodes: Array<{
                id: string
                name: string
                slug: string
              }>
            }
            tags: {
              nodes: Array<{
                id: string
                name: string
                slug: string
              }>
            }
          }
        }>
      }
    }>({
      query,
      variables,
      locale,
    })
  }

  /**
   * 根据 slug 获取单篇文章
   */
  async getPostBySlug(slug: string, locale?: string) {
    const query = `
      query GetPost($slug: ID!) {
        post(id: $slug, idType: SLUG) {
          id
          databaseId
          title
          slug
          excerpt
          content
          date
          modified
          featuredImage {
            node {
              id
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
              id
              name
              slug
              avatar {
                url
              }
            }
          }
          categories {
            nodes {
              id
              name
              slug
            }
          }
          tags {
            nodes {
              id
              name
              slug
            }
          }
        }
      }
    `

    return this.query<{
      post: {
        id: string
        databaseId: number
        title: string
        slug: string
        excerpt: string
        content: string
        date: string
        modified: string
        featuredImage?: {
          node: {
            id: string
            sourceUrl: string
            altText: string
            mediaDetails: {
              width: number
              height: number
            }
          }
        }
        author: {
          node: {
            id: string
            name: string
            slug: string
            avatar: {
              url: string
            }
          }
        }
        categories: {
          nodes: Array<{
            id: string
            name: string
            slug: string
          }>
        }
        tags: {
          nodes: Array<{
            id: string
            name: string
            slug: string
          }>
        }
      }
    }>({
      query,
      variables: { slug },
      locale,
    })
  }

  /**
   * 获取所有分类
   */
  async getCategories(locale?: string) {
    const query = `
      query GetCategories {
        categories {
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

    return this.query<{
      categories: {
        nodes: Array<{
          id: string
          name: string
          slug: string
          description: string
          count: number
        }>
      }
    }>({
      query,
      locale,
    })
  }

  /**
   * 获取所有标签
   */
  async getTags(locale?: string) {
    const query = `
      query GetTags {
        tags {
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

    return this.query<{
      tags: {
        nodes: Array<{
          id: string
          name: string
          slug: string
          description: string
          count: number
        }>
      }
    }>({
      query,
      locale,
    })
  }

  /**
   * 搜索文章
   */
  async searchPosts(searchTerm: string, first: number = 10, locale?: string) {
    return this.getPosts({
      search: searchTerm,
      first,
      locale,
    })
  }

  /**
   * 获取分类下的文章
   */
  async getPostsByCategory(categorySlug: string, first: number = 10, locale?: string) {
    return this.getPosts({
      categorySlug,
      first,
      locale,
    })
  }
}

/**
 * 使用 WordPress GraphQL 客户端的 composable
 */
export function useWordPressGraphQL() {
  const config = useRuntimeConfig()
  const endpoint = config.public.wordpressGraphqlEndpoint

  if (!endpoint) {
    throw new Error('WordPress GraphQL endpoint not configured')
  }

  const client = new WordPressGraphQLClient(endpoint)

  return {
    client,
    // 便捷方法
    getPosts: (options?: Parameters<typeof client.getPosts>[0]) => client.getPosts(options),
    getPostBySlug: (slug: string, locale?: string) => client.getPostBySlug(slug, locale),
    getCategories: (locale?: string) => client.getCategories(locale),
    getTags: (locale?: string) => client.getTags(locale),
    searchPosts: (searchTerm: string, first?: number, locale?: string) => 
      client.searchPosts(searchTerm, first, locale),
    getPostsByCategory: (categorySlug: string, first?: number, locale?: string) => 
      client.getPostsByCategory(categorySlug, first, locale),
  }
}
