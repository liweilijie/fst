# WordPress GraphQL 集成指南

本文档介绍如何在 Nuxt 3 应用中使用 WordPress GraphQL 客户端和多语言功能。

## 🚀 功能特性

- **GraphQL 客户端**: 完整的 WordPress GraphQL 查询支持
- **多语言支持**: 自动语言检测和内容本地化
- **类型安全**: 完整的 TypeScript 类型定义
- **错误处理**: 完善的错误处理和重试机制
- **缓存支持**: 内置缓存和性能优化
- **分页支持**: 游标分页和传统分页

## 📦 安装和配置

### 1. 环境配置

在 `nuxt.config.ts` 中配置 WordPress GraphQL 端点：

```typescript
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      wordpressGraphqlEndpoint: 'http://your-wordpress-site.com/graphql'
    }
  }
})
```

### 2. WordPress 插件要求

确保 WordPress 安装了以下插件：
- [WPGraphQL](https://wordpress.org/plugins/wp-graphql/) - GraphQL API
- [WPGraphQL for ACF](https://wordpress.org/plugins/wp-graphql-acf/) - 高级自定义字段支持
- [WPML](https://wpml.org/) 或 [Polylang](https://polylang.pro/) - 多语言支持

## 🔧 使用方法

### 基础用法

```vue
<script setup>
// 使用 WordPress 内容管理
const { 
  getPosts, 
  getPostBySlug, 
  currentLocale,
  formatDate 
} = useWordPressContent()

// 获取文章列表
const posts = await getPosts({ first: 10 })

// 获取单篇文章
const post = await getPostBySlug('my-post-slug')

// 格式化日期
const formattedDate = formatDate(post.date)
</script>
```

### 多语言支持

```vue
<script setup>
const { locale } = useI18n()
const { getPosts } = useWordPressContent()

// 自动使用当前语言
const posts = await getPosts({ first: 10 })

// 指定语言
const chinesePosts = await getPosts({ 
  first: 10, 
  locale: 'zh' 
})
</script>
```

### 高级查询

```vue
<script setup>
const { client } = useWordPressContent()

// 自定义 GraphQL 查询
const customQuery = `
  query GetCustomPosts($category: String!) {
    posts(where: { categoryName: $category }) {
      edges {
        node {
          title
          excerpt
          author {
            node {
              name
            }
          }
        }
      }
    }
  }
`

const result = await client.query({
  query: customQuery,
  variables: { category: 'technology' },
  locale: 'en'
})
</script>
```

## 📚 API 参考

### useWordPressContent()

主要的 WordPress 内容管理 composable。

#### 方法

- `getPosts(options)` - 获取文章列表
- `getPostBySlug(slug, locale)` - 根据 slug 获取文章
- `getCategories(locale)` - 获取分类列表
- `getTags(locale)` - 获取标签列表
- `searchPosts(term, limit, locale)` - 搜索文章
- `getPostsByCategory(category, limit, locale)` - 获取分类下的文章
- `getRelatedPosts(post, limit, locale)` - 获取相关文章
- `getPopularPosts(limit, locale)` - 获取热门文章
- `getLatestPosts(limit, locale)` - 获取最新文章

#### 工具方法

- `formatDate(date, locale)` - 格式化日期
- `generateExcerpt(content, maxLength)` - 生成摘要
- `getFeaturedImageUrl(post)` - 获取特色图片 URL
- `getAuthorInfo(post)` - 获取作者信息
- `getCategoryInfo(post)` - 获取分类信息
- `getTagInfo(post)` - 获取标签信息

### useLocalizedFetch()

多语言感知的 fetch 封装。

#### 方法

- `get(url, options)` - GET 请求
- `post(url, body, options)` - POST 请求
- `put(url, body, options)` - PUT 请求
- `delete(url, options)` - DELETE 请求
- `patch(url, body, options)` - PATCH 请求
- `upload(url, formData, options)` - 文件上传
- `withRetry(fn, maxRetries, delay)` - 带重试的请求
- `concurrent(requests, maxConcurrent)` - 并发请求

### useWordPressGraphQL()

底层的 GraphQL 客户端。

#### 方法

- `query(options)` - 执行 GraphQL 查询
- `getPosts(options)` - 获取文章
- `getPostBySlug(slug, locale)` - 获取单篇文章
- `getCategories(locale)` - 获取分类
- `getTags(locale)` - 获取标签

## 🌍 多语言配置

### 语言检测

系统会自动检测用户的语言偏好：

1. **Cookie**: 从 `i18n_redirected` cookie 读取
2. **浏览器语言**: 自动检测浏览器语言设置
3. **手动切换**: 用户手动选择语言

### 内容本地化

```typescript
// 自动添加语言请求头
const response = await fetch('/api/posts', {
  headers: {
    'Accept-Language': 'zh-CN',
    'X-Locale': 'zh'
  }
})
```

## 🔍 搜索和过滤

### 文章搜索

```typescript
// 搜索文章
const searchResults = await searchPosts('WordPress', 10)

// 按分类过滤
const categoryPosts = await getPostsByCategory('technology', 10)

// 组合搜索
const posts = await getPosts({
  search: 'WordPress',
  categorySlug: 'technology',
  first: 10
})
```

### 高级过滤

```typescript
// 自定义 GraphQL 查询进行复杂过滤
const customQuery = `
  query GetFilteredPosts($search: String, $categories: [String!], $dateAfter: String) {
    posts(
      where: {
        search: $search
        categoryNameIn: $categories
        dateQuery: { after: $dateAfter }
      }
    ) {
      edges {
        node {
          title
          excerpt
          date
        }
      }
    }
  }
`
```

## 📱 响应式设计

所有组件都支持响应式设计：

```vue
<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <article v-for="post in posts" :key="post.id" class="post-card">
      <!-- 文章内容 -->
    </article>
  </div>
</template>
```

## 🚨 错误处理

### 网络错误

```typescript
try {
  const posts = await getPosts()
} catch (error) {
  if (error.message.includes('Network Error')) {
    // 处理网络错误
    showOfflineMessage()
  } else {
    // 处理其他错误
    showErrorMessage(error.message)
  }
}
```

### 重试机制

```typescript
const { withRetry } = useLocalizedFetch()

const posts = await withRetry(
  () => getPosts(),
  3, // 最大重试次数
  1000 // 重试延迟（毫秒）
)
```

## 📊 性能优化

### 缓存策略

```typescript
// 使用 Nuxt 的缓存
const posts = await $fetch('/api/posts', {
  key: `posts-${locale.value}`,
  getCachedData: (key) => {
    // 自定义缓存逻辑
    return nuxtStorage.getItem(key)
  }
})
```

### 分页优化

```typescript
// 游标分页
const posts = await getPosts({
  first: 20,
  after: cursor
})

// 无限滚动
const loadMore = async () => {
  if (pageInfo.value.hasNextPage) {
    const morePosts = await getPosts({
      first: 10,
      after: pageInfo.value.endCursor
    })
    posts.value.push(...morePosts.edges)
  }
}
```

## 🔧 自定义和扩展

### 添加新的查询方法

```typescript
// 在 useWordPressContent 中添加新方法
async function getPostsByAuthor(authorSlug: string, first: number = 10) {
  const query = `
    query GetPostsByAuthor($authorSlug: String!, $first: Int!) {
      posts(
        first: $first
        where: { authorName: $authorSlug }
      ) {
        edges {
          node {
            title
            excerpt
            date
          }
        }
      }
    }
  `
  
  return client.query({
    query,
    variables: { authorSlug, first }
  })
}
```

### 自定义错误处理

```typescript
// 创建自定义错误处理器
function createErrorHandler() {
  return (error: Error, context: string) => {
    console.error(`Error in ${context}:`, error)
    
    // 发送错误到监控服务
    if (process.env.NODE_ENV === 'production') {
      sendErrorToMonitoring(error, context)
    }
    
    // 显示用户友好的错误消息
    showUserFriendlyError(error)
  }
}
```

## 📝 示例页面

查看 `pages/blog-example.vue` 了解完整的使用示例，包括：

- 文章列表展示
- 语言切换
- 搜索功能
- 分页导航
- 相关文章
- 错误处理

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个集成！

## 📄 许可证

MIT License
