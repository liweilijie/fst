import { useWordPressGraphQL } from './useWordPressGraphQL'
import { useLocalizedFetch } from './useLocalizedFetch'
import { useI18n } from '#app'

export interface Post {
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

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  count: number
}

export interface Tag {
  id: string
  name: string
  slug: string
  description: string
  count: number
}

export interface PostsResponse {
  posts: {
    pageInfo: {
      hasNextPage: boolean
      hasPreviousPage: boolean
      startCursor: string
      endCursor: string
    }
    edges: Array<{
      cursor: string
      node: Post
    }>
  }
}

export interface PostResponse {
  post: Post
}

export interface CategoriesResponse {
  categories: {
    nodes: Category[]
  }
}

export interface TagsResponse {
  tags: {
    nodes: Tag[]
  }
}

/**
 * WordPress 内容管理 composable
 */
export function useWordPressContent() {
  const { locale } = useI18n()
  const wpGraphQL = useWordPressGraphQL()
  const localizedFetch = useLocalizedFetch()

  /**
   * 获取当前语言
   */
  const currentLocale = computed(() => locale.value)

  /**
   * 获取所有文章（支持分页和语言）
   */
  async function getPosts(options: {
    first?: number
    after?: string
    categorySlug?: string
    search?: string
    locale?: string
  } = {}) {
    const { locale: customLocale, ...queryOptions } = options
    const targetLocale = customLocale || currentLocale.value
    
    try {
      const response = await wpGraphQL.getPosts({
        ...queryOptions,
        locale: targetLocale,
      })
      
      return response
    } catch (error) {
      console.error('Failed to fetch posts:', error)
      throw error
    }
  }

  /**
   * 根据 slug 获取单篇文章
   */
  async function getPostBySlug(slug: string, customLocale?: string) {
    const targetLocale = customLocale || currentLocale.value
    
    try {
      const response = await wpGraphQL.getPostBySlug(slug, targetLocale)
      return response
    } catch (error) {
      console.error(`Failed to fetch post with slug "${slug}":`, error)
      throw error
    }
  }

  /**
   * 获取所有分类
   */
  async function getCategories(customLocale?: string) {
    const targetLocale = customLocale || currentLocale.value
    
    try {
      const response = await wpGraphQL.getCategories(targetLocale)
      return response
    } catch (error) {
      console.error('Failed to fetch categories:', error)
      throw error
    }
  }

  /**
   * 获取所有标签
   */
  async function getTags(customLocale?: string) {
    const targetLocale = customLocale || currentLocale.value
    
    try {
      const response = await wpGraphQL.getTags(targetLocale)
      return response
    } catch (error) {
      console.error('Failed to fetch tags:', error)
      throw error
    }
  }

  /**
   * 搜索文章
   */
  async function searchPosts(searchTerm: string, first: number = 10, customLocale?: string) {
    const targetLocale = customLocale || currentLocale.value
    
    try {
      const response = await wpGraphQL.searchPosts(searchTerm, first, targetLocale)
      return response
    } catch (error) {
      console.error(`Failed to search posts for "${searchTerm}":`, error)
      throw error
    }
  }

  /**
   * 获取分类下的文章
   */
  async function getPostsByCategory(categorySlug: string, first: number = 10, customLocale?: string) {
    const targetLocale = customLocale || currentLocale.value
    
    try {
      const response = await wpGraphQL.getPostsByCategory(categorySlug, first, targetLocale)
      return response
    } catch (error) {
      console.error(`Failed to fetch posts for category "${categorySlug}":`, error)
      throw error
    }
  }

  /**
   * 获取相关文章（基于分类和标签）
   */
  async function getRelatedPosts(post: Post, first: number = 5, customLocale?: string) {
    const targetLocale = customLocale || currentLocale.value
    
    try {
      // 获取文章的分类和标签
      const categorySlugs = post.categories.nodes.map(cat => cat.slug)
      const tagSlugs = post.tags.nodes.map(tag => tag.slug)
      
      // 构建查询条件
      let query = `
        query GetRelatedPosts($first: Int!, $excludeIds: [ID!], $categorySlugs: [String!], $tagSlugs: [String!]) {
          posts(
            first: $first
            where: {
              notIn: $excludeIds
              or: [
                { categoryNameIn: $categorySlugs }
                { tagSlugIn: $tagSlugs }
              ]
              orderby: { field: DATE, order: DESC }
            }
          ) {
            edges {
              node {
                id
                databaseId
                title
                slug
                excerpt
                date
                featuredImage {
                  node {
                    sourceUrl
                    altText
                  }
                }
                categories {
                  nodes {
                    name
                    slug
                  }
                }
              }
            }
          }
        }
      `

      const variables = {
        first,
        excludeIds: [post.id],
        categorySlugs,
        tagSlugs,
      }

      const response = await wpGraphQL.client.query({
        query,
        variables,
        locale: targetLocale,
      })

      return response
    } catch (error) {
      console.error('Failed to fetch related posts:', error)
      throw error
    }
  }

  /**
   * 获取热门文章（基于访问量或其他指标）
   */
  async function getPopularPosts(first: number = 5, customLocale?: string) {
    const targetLocale = customLocale || currentLocale.value
    
    try {
      const response = await wpGraphQL.getPosts({
        first,
        locale: targetLocale,
      })
      
      // 这里可以根据需要添加排序逻辑
      // 例如按评论数、访问量等排序
      
      return response
    } catch (error) {
      console.error('Failed to fetch popular posts:', error)
      throw error
    }
  }

  /**
   * 获取最新文章
   */
  async function getLatestPosts(first: number = 5, customLocale?: string) {
    const targetLocale = customLocale || currentLocale.value
    
    try {
      const response = await wpGraphQL.getPosts({
        first,
        locale: targetLocale,
      })
      
      return response
    } catch (error) {
      console.error('Failed to fetch latest posts:', error)
      throw error
    }
  }

  /**
   * 格式化日期
   */
  function formatDate(dateString: string, locale?: string): string {
    const targetLocale = locale || currentLocale.value
    const date = new Date(dateString)
    
    return new Intl.DateTimeFormat(targetLocale === 'zh' ? 'zh-CN' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date)
  }

  /**
   * 生成摘要
   */
  function generateExcerpt(content: string, maxLength: number = 150): string {
    // 移除 HTML 标签
    const plainText = content.replace(/<[^>]*>/g, '')
    
    if (plainText.length <= maxLength) {
      return plainText
    }
    
    // 截断到最近的单词边界
    const truncated = plainText.substring(0, maxLength)
    const lastSpace = truncated.lastIndexOf(' ')
    
    if (lastSpace > 0) {
      return truncated.substring(0, lastSpace) + '...'
    }
    
    return truncated + '...'
  }

  /**
   * 获取特色图片 URL
   */
  function getFeaturedImageUrl(post: Post): string | null {
    return post.featuredImage?.node?.sourceUrl || null
  }

  /**
   * 获取作者信息
   */
  function getAuthorInfo(post: Post) {
    return {
      name: post.author.node.name,
      slug: post.author.node.slug,
      avatar: post.author.node.avatar?.url,
    }
  }

  /**
   * 获取分类信息
   */
  function getCategoryInfo(post: Post) {
    return post.categories.nodes.map(cat => ({
      name: cat.name,
      slug: cat.slug,
    }))
  }

  /**
   * 获取标签信息
   */
  function getTagInfo(post: Post) {
    return post.tags.nodes.map(tag => ({
      name: tag.name,
      slug: tag.slug,
    }))
  }

  return {
    // 当前语言
    currentLocale,
    
    // 数据获取方法
    getPosts,
    getPostBySlug,
    getCategories,
    getTags,
    searchPosts,
    getPostsByCategory,
    getRelatedPosts,
    getPopularPosts,
    getLatestPosts,
    
    // 工具方法
    formatDate,
    generateExcerpt,
    getFeaturedImageUrl,
    getAuthorInfo,
    getCategoryInfo,
    getTagInfo,
    
    // 原始客户端（用于高级查询）
    client: wpGraphQL.client,
  }
}
