declare module 'wordpress' {
  export interface WordPressPost {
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

  export interface WordPressCategory {
    id: string
    name: string
    slug: string
    description: string
    count: number
  }

  export interface WordPressTag {
    id: string
    name: string
    slug: string
    description: string
    count: number
  }

  export interface WordPressAuthor {
    id: string
    name: string
    slug: string
    avatar: {
      url: string
    }
    description?: string
    website?: string
  }

  export interface WordPressMedia {
    id: string
    sourceUrl: string
    altText: string
    caption?: string
    description?: string
    mediaDetails: {
      width: number
      height: number
      sizes: Array<{
        name: string
        sourceUrl: string
        width: number
        height: number
      }>
    }
  }

  export interface WordPressPage {
    id: string
    databaseId: number
    title: string
    slug: string
    content: string
    excerpt: string
    date: string
    modified: string
    featuredImage?: WordPressMedia
    parent?: {
      node: WordPressPage
    }
    children?: {
      nodes: WordPressPage[]
    }
  }

  export interface WordPressComment {
    id: string
    content: string
    date: string
    author: {
      node: {
        name: string
        email?: string
        url?: string
      }
    }
    parent?: {
      node: WordPressComment
    }
    replies?: {
      nodes: WordPressComment[]
    }
  }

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

  export interface PostsQueryOptions {
    first?: number
    after?: string
    before?: string
    categorySlug?: string
    tagSlug?: string
    authorSlug?: string
    search?: string
    orderBy?: 'DATE' | 'TITLE' | 'COMMENT_COUNT' | 'MODIFIED'
    order?: 'ASC' | 'DESC'
    status?: 'PUBLISH' | 'DRAFT' | 'PRIVATE'
    locale?: string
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
        node: WordPressPost
      }>
    }
  }

  export interface PostResponse {
    post: WordPressPost
  }

  export interface CategoriesResponse {
    categories: {
      nodes: WordPressCategory[]
    }
  }

  export interface TagsResponse {
    tags: {
      nodes: WordPressTag[]
    }
  }

  export interface AuthorsResponse {
    users: {
      nodes: WordPressAuthor[]
    }
  }

  export interface PagesResponse {
    pages: {
      pageInfo: {
        hasNextPage: boolean
        hasPreviousPage: boolean
        startCursor: string
        endCursor: string
      }
      edges: Array<{
        cursor: string
        node: WordPressPage
      }>
    }
  }

  export interface CommentsResponse {
    comments: {
      nodes: WordPressComment[]
    }
  }

  export interface SearchResponse {
    posts: {
      pageInfo: {
        hasNextPage: boolean
        hasPreviousPage: boolean
        startCursor: string
        endCursor: string
      }
      edges: Array<{
        cursor: string
        node: WordPressPost
      }>
    }
    pages: {
      pageInfo: {
        hasNextPage: boolean
        hasPreviousPage: boolean
        startCursor: string
        endCursor: string
      }
      edges: Array<{
        cursor: string
        node: WordPressPage
      }>
    }
  }
}

declare module 'localized-fetch' {
  export interface LocalizedFetchOptions extends RequestInit {
    locale?: string
    cache?: RequestCache
    next?: NextFetchRequestConfig
  }

  export interface LocalizedFetchResponse<T = any> {
    data: T
    status: number
    statusText: string
    headers: Headers
    ok: boolean
  }

  export interface LocalizedFetchAPI {
    fetch: <T = any>(url: string | URL | Request, options?: LocalizedFetchOptions) => Promise<LocalizedFetchResponse<T>>
    get: <T = any>(url: string, options?: Omit<LocalizedFetchOptions, 'method'>) => Promise<LocalizedFetchResponse<T>>
    post: <T = any>(url: string, body?: any, options?: Omit<LocalizedFetchOptions, 'method' | 'body'>) => Promise<LocalizedFetchResponse<T>>
    put: <T = any>(url: string, body?: any, options?: Omit<LocalizedFetchOptions, 'method' | 'body'>) => Promise<LocalizedFetchResponse<T>>
    delete: <T = any>(url: string, options?: Omit<LocalizedFetchOptions, 'method'>) => Promise<LocalizedFetchResponse<T>>
    patch: <T = any>(url: string, body?: any, options?: Omit<LocalizedFetchOptions, 'method' | 'body'>) => Promise<LocalizedFetchResponse<T>>
    upload: <T = any>(url: string, formData: FormData, options?: Omit<LocalizedFetchOptions, 'method' | 'body'>) => Promise<LocalizedFetchResponse<T>>
    withRetry: <T = any>(fetchFn: () => Promise<LocalizedFetchResponse<T>>, maxRetries?: number, delay?: number) => Promise<LocalizedFetchResponse<T>>
    concurrent: <T = any>(requests: Array<() => Promise<LocalizedFetchResponse<T>>>, maxConcurrent?: number) => Promise<LocalizedFetchResponse<T>[]>
    locale: string
  }
}

declare module 'wordpress-graphql' {
  export interface WordPressGraphQLClient {
    query<T = any>(options: import('wordpress').GraphQLRequestOptions): Promise<import('wordpress').GraphQLResponse<T>>
    getPosts(options?: import('wordpress').PostsQueryOptions): Promise<import('wordpress').GraphQLResponse<import('wordpress').PostsResponse>>
    getPostBySlug(slug: string, locale?: string): Promise<import('wordpress').GraphQLResponse<import('wordpress').PostResponse>>
    getCategories(locale?: string): Promise<import('wordpress').GraphQLResponse<import('wordpress').CategoriesResponse>>
    getTags(locale?: string): Promise<import('wordpress').GraphQLResponse<import('wordpress').TagsResponse>>
    searchPosts(searchTerm: string, first?: number, locale?: string): Promise<import('wordpress').GraphQLResponse<import('wordpress').PostsResponse>>
    getPostsByCategory(categorySlug: string, first?: number, locale?: string): Promise<import('wordpress').GraphQLResponse<import('wordpress').PostsResponse>>
  }

  export interface WordPressGraphQLAPI {
    client: WordPressGraphQLClient
    getPosts: (options?: import('wordpress').PostsQueryOptions) => Promise<import('wordpress').GraphQLResponse<import('wordpress').PostsResponse>>
    getPostBySlug: (slug: string, locale?: string) => Promise<import('wordpress').GraphQLResponse<import('wordpress').PostResponse>>
    getCategories: (locale?: string) => Promise<import('wordpress').GraphQLResponse<import('wordpress').CategoriesResponse>>
    getTags: (locale?: string) => Promise<import('wordpress').GraphQLResponse<import('wordpress').TagsResponse>>
    searchPosts: (searchTerm: string, first?: number, locale?: string) => Promise<import('wordpress').GraphQLResponse<import('wordpress').PostsResponse>>
    getPostsByCategory: (categorySlug: string, first?: number, locale?: string) => Promise<import('wordpress').GraphQLResponse<import('wordpress').PostsResponse>>
  }
}

declare module 'wordpress-content' {
  export interface WordPressContentAPI {
    currentLocale: ComputedRef<string>
    getPosts: (options?: import('wordpress').PostsQueryOptions) => Promise<import('wordpress').GraphQLResponse<import('wordpress').PostsResponse>>
    getPostBySlug: (slug: string, customLocale?: string) => Promise<import('wordpress').GraphQLResponse<import('wordpress').PostResponse>>
    getCategories: (customLocale?: string) => Promise<import('wordpress').GraphQLResponse<import('wordpress').CategoriesResponse>>
    getTags: (customLocale?: string) => Promise<import('wordpress').GraphQLResponse<import('wordpress').TagsResponse>>
    searchPosts: (searchTerm: string, first?: number, customLocale?: string) => Promise<import('wordpress').GraphQLResponse<import('wordpress').PostsResponse>>
    getPostsByCategory: (categorySlug: string, first?: number, customLocale?: string) => Promise<import('wordpress').GraphQLResponse<import('wordpress').PostsResponse>>
    getRelatedPosts: (post: import('wordpress').WordPressPost, first?: number, customLocale?: string) => Promise<import('wordpress').GraphQLResponse<import('wordpress').PostsResponse>>
    getPopularPosts: (first?: number, customLocale?: string) => Promise<import('wordpress').GraphQLResponse<import('wordpress').PostsResponse>>
    getLatestPosts: (first?: number, customLocale?: string) => Promise<import('wordpress').GraphQLResponse<import('wordpress').PostsResponse>>
    formatDate: (dateString: string, locale?: string) => string
    generateExcerpt: (content: string, maxLength?: number) => string
    getFeaturedImageUrl: (post: import('wordpress').WordPressPost) => string | null
    getAuthorInfo: (post: import('wordpress').WordPressPost) => { name: string; slug: string; avatar?: string }
    getCategoryInfo: (post: import('wordpress').WordPressPost) => Array<{ name: string; slug: string }>
    getTagInfo: (post: import('wordpress').WordPressPost) => Array<{ name: string; slug: string }>
    client: import('wordpress-graphql').WordPressGraphQLClient
  }
}
