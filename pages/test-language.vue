<template>
  <div class="min-h-screen bg-gray-50 p-8">
    <div class="max-w-4xl mx-auto">
      <!-- 标题 -->
      <h1 class="text-3xl font-bold text-gray-900 mb-8">
        {{ $t('nav.home') }} - 语言测试页面
      </h1>

      <!-- 当前语言信息 -->
      <div class="bg-white p-6 rounded-lg shadow-sm mb-6">
        <h2 class="text-xl font-semibold mb-4">当前语言状态</h2>
        <div class="space-y-2 text-sm">
          <p><strong>当前语言:</strong> {{ $i18n.locale }}</p>
          <p><strong>语言代码:</strong> {{ locale }}</p>
          <p><strong>完整语言:</strong> {{ $i18n.getLocale() }}</p>
          <p><strong>可用语言:</strong> {{ $i18n.locales.map(l => l.code).join(', ') }}</p>
        </div>
      </div>

      <!-- 语言切换器 -->
      <div class="bg-white p-6 rounded-lg shadow-sm mb-6">
        <h2 class="text-xl font-semibold mb-4">语言切换</h2>
        <div class="flex space-x-4">
          <button 
            @click="switchToEnglish"
            :class="[
              'px-6 py-3 rounded-lg font-medium transition-colors',
              locale === 'en' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            ]"
          >
            🇺🇸 English
          </button>
          <button 
            @click="switchToChinese"
            :class="[
              'px-6 py-3 rounded-lg font-medium transition-colors',
              locale === 'zh' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            ]"
          >
            🇨🇳 中文
          </button>
        </div>
      </div>

      <!-- 翻译测试 -->
      <div class="bg-white p-6 rounded-lg shadow-sm mb-6">
        <h2 class="text-xl font-semibold mb-4">翻译测试</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-2">
            <h3 class="font-medium">导航</h3>
            <p><strong>首页:</strong> {{ $t('nav.home') }}</p>
            <p><strong>关于:</strong> {{ $t('nav.about') }}</p>
            <p><strong>服务:</strong> {{ $t('nav.services') }}</p>
            <p><strong>项目:</strong> {{ $t('nav.projects') }}</p>
            <p><strong>博客:</strong> {{ $t('nav.blogs') }}</p>
            <p><strong>联系:</strong> {{ $t('nav.contact') }}</p>
          </div>
          <div class="space-y-2">
            <h3 class="font-medium">通用</h3>
            <p><strong>联系我们:</strong> {{ $t('common.getInTouch') }}</p>
            <p><strong>了解更多:</strong> {{ $t('common.learnMore') }}</p>
            <p><strong>查看项目:</strong> {{ $t('common.viewProjects') }}</p>
          </div>
        </div>
      </div>

      <!-- 路由测试 -->
      <div class="bg-white p-6 rounded-lg shadow-sm mb-6">
        <h2 class="text-xl font-semibold mb-4">路由测试</h2>
        <div class="space-y-2">
          <p><strong>英文首页:</strong> {{ localePath('/') }}</p>
          <p><strong>中文首页:</strong> {{ localePath('/zh/') }}</p>
          <p><strong>英文博客:</strong> {{ localePath('/blogs') }}</p>
          <p><strong>中文博客:</strong> {{ localePath('/zh/blogs') }}</p>
        </div>
        <div class="mt-4 space-x-2">
          <NuxtLink 
            :to="localePath('/')"
            class="inline-block px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            英文首页
          </NuxtLink>
          <NuxtLink 
            :to="localePath('/zh/')"
            class="inline-block px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            中文首页
          </NuxtLink>
        </div>
      </div>

      <!-- 调试信息 -->
      <div class="bg-white p-6 rounded-lg shadow-sm">
        <h2 class="text-xl font-semibold mb-4">调试信息</h2>
        <details class="text-sm">
          <summary class="cursor-pointer font-medium">点击查看详细信息</summary>
          <pre class="mt-2 p-4 bg-gray-100 rounded overflow-auto">{{ debugInfo }}</pre>
        </details>
      </div>
    </div>
  </div>
</template>

<script setup>
const { locale } = useI18n()
const { localePath } = useLocalePath()

// 语言切换函数
function switchToEnglish() {
  console.log('切换到英文')
  locale.value = 'en'
}

function switchToChinese() {
  console.log('切换到中文')
  locale.value = 'zh'
}

// 调试信息
const debugInfo = computed(() => ({
  currentLocale: locale.value,
  i18nLocale: $i18n.locale,
  availableLocales: $i18n.locales,
  currentRoute: $route.path,
  browserLanguage: navigator.language,
  cookies: document.cookie,
  timestamp: new Date().toISOString()
}))

// 监听语言变化
watch(locale, (newLocale, oldLocale) => {
  console.log(`语言从 ${oldLocale} 切换到 ${newLocale}`)
})

// 页面加载时记录
onMounted(() => {
  console.log('页面加载完成，当前语言:', locale.value)
  console.log('i18n 实例:', $i18n)
})
</script>
