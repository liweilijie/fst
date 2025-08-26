# WordPress + GraphQL 设置指南

## 概述
这个项目已经集成了WordPress + GraphQL来展示博客文章。以下是设置步骤：

## 1. WordPress 站点设置

### 安装 GraphQL 插件
在WordPress管理后台安装并激活以下插件：
- **WPGraphQL** - 主要的GraphQL插件
- **WPGraphQL for ACF** - 如果需要自定义字段支持

### 配置 GraphQL 端点
1. 进入 WordPress 管理后台
2. 导航到 GraphQL > Settings
3. 确保 GraphQL 端点已启用（通常是 `/graphql`）
4. 配置权限设置

## 2. 项目配置

### 更新 WordPress URL
编辑 `utils/wordpress.js` 文件，将以下URL替换为你的WordPress站点URL：

```javascript
export const WORDPRESS_CONFIG = {
  // 替换为你的实际WordPress站点URL
  GRAPHQL_ENDPOINT: 'https://your-wordpress-site.com/graphql',
  // ... 其他配置
}
```

### 环境变量（可选）
创建 `.env` 文件来管理配置：

```bash
# WordPress 配置
WORDPRESS_SITE_URL=https://your-wordpress-site.com
WORDPRESS_GRAPHQL_ENDPOINT=https://your-wordpress-site.com/graphql

# 可选：WordPress 认证令牌
WORDPRESS_AUTH_TOKEN=your_auth_token_here
```

## 3. 功能特性

### 博客列表页面 (`/blogs`)
- 显示所有WordPress文章
- 支持特色图片
- 显示发布日期和作者
- 响应式网格布局
- 加载状态和错误处理

### 单篇文章页面 (`/blogs/[slug]`)
- 完整的文章内容
- 特色图片展示
- 作者信息和发布日期
- 面包屑导航
- 响应式设计

### 支持的内容类型
- 文章标题和内容
- 特色图片
- 摘要
- 作者信息
- 分类和标签
- 发布日期

## 4. 自定义和扩展

### 添加新字段
在 `utils/wordpress.js` 中的GraphQL查询中添加新字段：

```javascript
export const QUERIES = {
  GET_POSTS: `
    query GetPosts($first: Int = 100) {
      posts(first: $first) {
        nodes {
          id
          title
          slug
          // 添加新字段
          customField {
            value
          }
        }
      }
    }
  `
}
```

### 添加分页
修改查询以支持分页：

```javascript
export const QUERIES = {
  GET_POSTS: `
    query GetPosts($first: Int = 10, $after: String) {
      posts(first: $first, after: $after) {
        nodes {
          id
          title
          slug
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `
}
```

### 添加分类筛选
创建按分类筛选文章的查询：

```javascript
export const QUERIES = {
  GET_POSTS_BY_CATEGORY: `
    query GetPostsByCategory($categorySlug: String!) {
      posts(where: { categoryName: $categorySlug }) {
        nodes {
          id
          title
          slug
        }
      }
    }
  `
}
```

## 5. 故障排除

### 常见问题

**GraphQL 端点不可访问**
- 检查WordPress站点是否正常运行
- 确认WPGraphQL插件已激活
- 检查WordPress的永久链接设置

**CORS 错误**
- 在WordPress中添加CORS头
- 或使用代理服务器

**认证问题**
- 如果需要认证，在 `utils/wordpress.js` 中取消注释认证代码
- 设置正确的认证令牌

### 调试
在浏览器控制台中查看网络请求和错误信息。确保：
1. GraphQL请求返回正确的数据格式
2. 没有CORS或认证错误
3. WordPress站点响应正常

## 6. 性能优化

### 缓存策略
- 使用Nuxt的内置缓存功能
- 考虑实现服务端缓存
- 优化图片加载

### SEO 优化
- 确保所有页面都有正确的meta标签
- 使用结构化数据
- 优化图片alt文本

## 7. 部署注意事项

### 生产环境
- 更新WordPress URL为生产环境地址
- 配置正确的环境变量
- 测试所有功能

### 安全考虑
- 限制GraphQL端点的访问权限
- 使用HTTPS
- 定期更新WordPress和插件

---

如有问题，请检查WordPress管理后台的GraphQL设置，或查看浏览器控制台的错误信息。
