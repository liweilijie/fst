# Brikly Construction Website

使用 Nuxt 3 + Tailwind CSS 复刻 Brikly Construction 整站风格，包括完整的页面布局、组件和响应式设计。

## 🚀 技术栈

- **Nuxt 3** - SSR/SSG/ISR，自动路由
- **Tailwind CSS** - 原子化样式系统
- **Vue 3** - 组合式 API
- **@nuxt/image** - 图片优化
- **响应式设计** - 移动端优先

## 📁 项目结构

```
fts/
├── components/          # 可复用组件
│   ├── AppHeader.vue   # 网站头部
│   ├── AppFooter.vue   # 网站底部
│   ├── HeroSection.vue # 首页 Hero 区域
│   ├── FeaturesSection.vue # 特色服务
│   ├── AboutSection.vue    # 关于我们
│   ├── ServicesPreview.vue # 服务预览
│   ├── ProjectsPreview.vue # 项目预览
│   ├── TestimonialsSection.vue # 客户评价
│   └── CtaBanner.vue      # CTA 横幅
├── layouts/             # 布局文件
│   └── default.vue      # 默认布局
├── pages/               # 页面文件
│   ├── index.vue        # 首页
│   ├── about.vue        # 关于页面
│   ├── services.vue     # 服务页面
│   ├── projects.vue     # 项目列表
│   ├── contact.vue      # 联系页面
│   └── projects/        # 项目详情
│       └── [slug].vue   # 动态项目页面
├── assets/              # 静态资源
│   └── css/
│       └── main.css     # 主样式文件
├── public/              # 公共文件
├── nuxt.config.ts       # Nuxt 配置
├── tailwind.config.js   # Tailwind 配置
└── package.json         # 依赖管理
```

## 🎨 设计特色

- **现代设计语言** - 简洁、专业的建筑公司风格
- **响应式布局** - 完美适配所有设备尺寸
- **组件化架构** - 高度可复用的组件系统
- **SEO 优化** - 完整的 meta 标签和语义化 HTML
- **性能优化** - 图片优化、代码分割等

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看网站

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📱 页面说明

### 首页 (/)
- Hero 区域展示公司核心价值
- 特色服务介绍
- 关于我们概览
- 服务预览
- 项目案例展示
- 客户评价
- CTA 横幅

### 关于页面 (/about)
- 公司故事
- 核心价值观
- 团队介绍
- 联系方式

### 服务页面 (/services)
- 详细服务介绍
- 服务流程说明
- 联系咨询

### 项目页面 (/projects)
- 项目列表展示
- 分类筛选
- 项目详情页面

### 联系页面 (/contact)
- 联系表单
- 联系信息
- 营业时间
- 地图位置

## 🎯 功能特性

- **响应式导航** - 移动端友好的导航菜单
- **项目筛选** - 按类型和状态筛选项目
- **联系表单** - 完整的联系表单功能
- **SEO 优化** - 每页都有完整的 meta 信息
- **无障碍访问** - 符合 WCAG 标准的可访问性

## 🔧 自定义配置

### 颜色主题

在 `tailwind.config.js` 中修改颜色配置：

```javascript
colors: {
  primary: {
    // 主色调配置
  },
  secondary: {
    // 辅助色配置
  }
}
```

### 组件样式

在 `assets/css/main.css` 中自定义组件样式：

```css
@layer components {
  .btn-primary {
    /* 主按钮样式 */
  }
}
```

## 📈 后续扩展

- **WordPress 集成** - 对接 Headless WordPress
- **多语言支持** - 国际化功能
- **博客系统** - 内容管理系统
- **在线预约** - 预约系统集成
- **支付集成** - 在线支付功能

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目。

## 📄 许可证

MIT License

---

**Brikly Construction** - Building Your Dreams to Reality
