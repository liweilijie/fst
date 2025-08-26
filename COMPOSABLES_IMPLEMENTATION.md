# WordPress GraphQL Composables 实现总结

## 🎯 目标
使用Nuxt 3的`composables/`目录重构WordPress GraphQL集成，实现更好的代码组织、可复用性和SSR感知。

## 📁 文件结构

### 1. `composables/wp.ts` - 核心封装
- **功能**: WordPress GraphQL的核心配置和基础查询函数
- **特性**: 
  - 运行时配置获取 (`useRuntimeConfig`)
  - 核心GraphQL查询函数 (`query`)
  - WordPress可用性检查 (`isAvailable`)
  - 使用`$fetch`进行HTTP请求

### 2. `composables/wp-queries.ts` - 查询语句
- **功能**: 集中存放所有GraphQL查询语句
- **包含查询**:
  - `getPosts` - 获取文章列表（支持分页）
  - `getPost` - 获取单篇文章
  - `getPostsByCategory` - 按分类获取文章
  - `getCategories` - 获取所有分类
  - `getTags` - 获取所有标签

### 3. `composables/wp-posts.ts` - 文章操作
- **功能**: 专门处理文章相关的操作
- **特性**:
  - 自动回退到演示数据
  - 与`useFetch`集成
  - 支持分类和标签查询
  - 错误处理和日志记录

### 4. `composables/wp-utils.ts` - 工具函数
- **功能**: WordPress数据处理工具
- **包含函数**:
  - `formatDate` - 日期格式化
  - `cleanExcerpt` - 清理摘要HTML标签
  - `cleanContent` - 清理内容HTML标签
  - `getExcerpt` - 智能摘要生成
  - `getFeaturedImage` - 特色图片处理
  - `getAuthorName` - 作者名称处理
  - `getCategoriesString` - 分类字符串化
  - `getTagsString` - 标签字符串化

## 🔧 配置更新

### `nuxt.config.ts`
```typescript
runtimeConfig: {
  public: {
    wordpressGraphqlEndpoint: 'https://theodore.test/graphql'
  }
}
```

### 页面集成示例
```vue
<script setup>
// 使用WordPress composables
const { usePosts, isAvailable } = useWordPressPosts()
const { formatDate, getExcerpt, getFeaturedImage } = useWordPressUtils()

// 获取文章数据
const { data, pending, error, refresh } = usePosts()

// 提取文章列表
const posts = computed(() => data.value?.data?.posts?.nodes || [])
</script>
```

## ✨ 优势

### 1. **自动导入**
- Nuxt自动导入所有composables
- 无需手动import语句
- 全局可用

### 2. **SSR感知**
- 服务端渲染友好
- 自动处理客户端/服务端差异
- 更好的SEO支持

### 3. **代码复用**
- 一次编写，多处使用
- 统一的错误处理
- 一致的API接口

### 4. **类型安全**
- TypeScript支持
- 智能提示和错误检查
- 更好的开发体验

### 5. **维护性**
- 清晰的职责分离
- 易于测试和调试
- 便于功能扩展

## 🚀 使用方式

### 基础用法
```vue
<script setup>
const { usePosts } = useWordPressPosts()
const { data, pending, error } = usePosts()
</script>
```

### 带参数查询
```vue
<script setup>
const { usePost } = useWordPressPosts()
const { data, pending, error } = usePost('article-slug')
</script>
```

### 工具函数使用
```vue
<template>
  <div>
    <img :src="getFeaturedImage(post.featuredImage)" :alt="post.title" />
    <p>{{ getExcerpt(post.excerpt, post.content) }}</p>
    <span>{{ formatDate(post.date) }}</span>
  </div>
</template>
```

## 🔄 下一步

1. **测试真实WordPress连接**
2. **添加更多查询类型**
3. **实现缓存策略**
4. **添加认证支持**
5. **性能优化**

## 📝 注意事项

- 所有composables都支持演示数据回退
- 错误处理已集成到每个函数中
- 使用`$fetch`而不是原生`fetch`以获得更好的Nuxt集成
- 运行时配置确保环境灵活性
