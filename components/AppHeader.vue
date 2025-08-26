<template>
  <header class="relative z-20 bg-brand-dark/90 backdrop-blur-sm border-b border-white/10">
    <div class="container-custom">
      <div class="flex items-center justify-between py-4">
        <!-- Logo -->
        <div class="flex items-center">
          <NuxtLink to="/" class="flex items-center hover:opacity-80 transition-opacity duration-200">
            <img 
              src="/images/logo.svg" 
              alt="Brikly Construction" 
              class="h-8 w-auto"
            />
          </NuxtLink>
        </div>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center space-x-8">
          <NuxtLink 
            :to="localePath('/')" 
            class="text-white hover:text-accent-button transition-colors duration-200 font-medium"
            active-class="text-accent-button border-b-2 border-accent-button pb-1"
          >
            {{ $t('nav.home') }}
          </NuxtLink>
          <NuxtLink 
            :to="localePath('/about')" 
            class="text-white hover:text-accent-button transition-colors duration-200 font-medium"
            active-class="text-accent-button border-b-2 border-accent-button pb-1"
          >
            {{ $t('nav.about') }}
          </NuxtLink>
          <NuxtLink 
            :to="localePath('/services')" 
            class="text-white hover:text-accent-button transition-colors duration-200 font-medium"
            active-class="text-accent-button border-b-2 border-accent-button pb-1"
          >
            {{ $t('nav.services') }}
          </NuxtLink>
          <NuxtLink 
            :to="localePath('/projects')" 
            class="text-white hover:text-accent-button transition-colors duration-200 font-medium"
            active-class="text-accent-button border-b-2 border-accent-button pb-1"
          >
            {{ $t('nav.projects') }}
          </NuxtLink>
          <NuxtLink 
            :to="localePath('/blogs')" 
            class="text-white hover:text-accent-button transition-colors duration-200 font-medium"
            active-class="text-accent-button border-b-2 border-accent-button pb-1"
          >
            {{ $t('nav.blogs') }}
          </NuxtLink>
          <NuxtLink 
            :to="localePath('/contact')" 
            class="text-white hover:text-accent-button transition-colors duration-200 font-medium"
            active-class="text-accent-button border-b-2 border-accent-button pb-1"
          >
            {{ $t('nav.contact') }}
          </NuxtLink>
        </nav>

        <!-- Language Switcher -->
        <div class="hidden md:flex items-center space-x-4">
          <div class="relative language-switcher">
            <button 
              @click="isLanguageMenuOpen = !isLanguageMenuOpen"
              class="flex items-center text-white hover:text-accent-button transition-colors duration-200"
            >
              <span class="mr-2">{{ locale === 'en' ? '🇺🇸' : '🇨🇳' }}</span>
              <span>{{ locale === 'en' ? 'EN' : 'ZH' }}</span>
              <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            
            <!-- Language Dropdown -->
            <div 
              v-show="isLanguageMenuOpen" 
              class="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg py-1 z-50"
            >
              <button 
                @click="switchLanguage('en')"
                class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                🇺🇸 English
              </button>
              <button 
                @click="switchLanguage('zh')"
                class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                🇨🇳 中文
              </button>
            </div>
          </div>
          
          <!-- CTA Button -->
          <button class="btn-primary">
            {{ $t('common.getInTouch') }}
          </button>
        </div>

        <!-- Mobile Menu Button -->
        <button 
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="md:hidden text-white hover:text-accent-button transition-colors duration-200"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

                      <!-- Mobile Navigation -->
        <div 
          v-show="isMobileMenuOpen" 
          class="md:hidden border-t border-white/10 bg-brand-dark/95 backdrop-blur-sm"
        >
          <div class="py-4 space-y-4">
            <NuxtLink 
              :to="localePath('/')" 
              class="block text-white hover:text-accent-button transition-colors duration-200 font-medium py-2"
              active-class="text-accent-button"
              @click="isMobileMenuOpen = false"
            >
              {{ $t('nav.home') }}
            </NuxtLink>
            <NuxtLink 
              :to="localePath('/about')" 
              class="block text-white hover:text-accent-button transition-colors duration-200 font-medium py-2"
              active-class="text-accent-button"
              @click="isMobileMenuOpen = false"
            >
              {{ $t('nav.about') }}
            </NuxtLink>
            <NuxtLink 
              :to="localePath('/services')" 
              class="block text-white hover:text-accent-button transition-colors duration-200 font-medium py-2"
              active-class="text-accent-button"
              @click="isMobileMenuOpen = false"
            >
              {{ $t('nav.services') }}
            </NuxtLink>
            <NuxtLink 
              :to="localePath('/projects')" 
              class="block text-white hover:text-accent-button transition-colors duration-200 font-medium py-2"
              active-class="text-accent-button"
              @click="isMobileMenuOpen = false"
            >
              {{ $t('nav.projects') }}
            </NuxtLink>
            <NuxtLink 
              :to="localePath('/blogs')" 
              class="block text-white hover:text-accent-button transition-colors duration-200 font-medium py-2"
              active-class="text-accent-button"
              @click="isMobileMenuOpen = false"
            >
              {{ $t('nav.blogs') }}
            </NuxtLink>
            <NuxtLink 
              :to="localePath('/contact')" 
              class="block text-white hover:text-accent-button transition-colors duration-200 font-medium py-2"
              active-class="text-accent-button"
              @click="isMobileMenuOpen = false"
            >
              {{ $t('nav.contact') }}
            </NuxtLink>
            <!-- Mobile Language Switcher -->
            <div class="border-t border-white/10 pt-4 mt-4 language-switcher">
              <div class="flex items-center justify-between">
                <span class="text-white text-sm">Language / 语言</span>
                <div class="flex space-x-2">
                  <button 
                    @click="switchLanguage('en')"
                    class="px-3 py-1 text-xs bg-white text-gray-800 rounded hover:bg-gray-100"
                  >
                    🇺🇸 EN
                  </button>
                  <button 
                    @click="switchLanguage('zh')"
                    class="px-3 py-1 text-xs bg-white text-gray-800 rounded hover:bg-gray-100"
                  >
                    🇨🇳 ZH
                  </button>
                </div>
              </div>
            </div>
            
            <button class="btn-primary w-full mt-4">
              {{ $t('common.getInTouch') }}
            </button>
          </div>
        </div>
    </div>
  </header>
</template>

<script setup>
const isMobileMenuOpen = ref(false)
const isLanguageMenuOpen = ref(false)

// Get i18n composables
const localePath = useLocalePath()
const { locale, t } = useI18n()
const route = useRoute()

// 获取 i18n 实例的备用方法
const i18nInstance = getCurrentInstance()?.appContext.config.globalProperties.$i18n

// 翻译状态管理
const translationReady = ref(false)
const currentTranslations = ref({})

// 监听语言变化
watch(locale, (newLocale, oldLocale) => {
  console.log('🔄 语言变化监听器触发:')
  console.log('  旧语言:', oldLocale)
  console.log('  新语言:', newLocale)
  console.log('  当前时间:', new Date().toISOString())
})

// 监听路由变化
watch(() => route.path, (newPath, oldPath) => {
  console.log('🛣️ 路由变化监听器触发:')
  console.log('  旧路径:', oldPath)
  console.log('  新路径:', newPath)
  console.log('  当前语言:', locale.value)
  console.log('  当前时间:', new Date().toISOString())
})

// Language switching function
async function switchLanguage(lang) {
  try {
    console.log('=== 语言切换开始 ===')
    console.log('目标语言:', lang)
    console.log('当前路径:', route.path)
    
    // 关闭语言菜单
    isLanguageMenuOpen.value = false
    
    // 计算目标路径
    let targetPath
    if (lang === 'en') {
      // 切换到英文：移除语言前缀
      if (route.path === '/zh') {
        targetPath = '/'
      } else if (route.path.startsWith('/zh/')) {
        const withoutPrefix = route.path.replace(/^\/zh\//, '/')
        targetPath = withoutPrefix === '' ? '/' : withoutPrefix
      } else {
        targetPath = route.path
      }
    } else {
      // 切换到中文：添加语言前缀（如果还没有的话）
      if (route.path === '/zh' || route.path.startsWith('/zh/')) {
        targetPath = route.path
      } else {
        targetPath = `/${lang}${route.path}`
      }
    }
    
    console.log('目标路径:', targetPath)
    
    // 设置语言并导航
    console.log('设置语言为:', lang)
    locale.value = lang
    
    // 直接导航到目标路径
    await navigateTo(targetPath, { replace: true })
    
    console.log('=== 语言切换完成 ===')
  } catch (error) {
    console.error('❌ 语言切换失败:', error)
    console.error('错误详情:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    })
  }
}

// Close language menu when clicking outside
onMounted(() => {
  console.log('=== AppHeader 组件挂载完成 ===')
  console.log('当前语言 - locale.value:', locale.value)
  console.log('当前语言 - locale.value:', locale.value)
  console.log('i18nInstance:', i18nInstance)
  console.log('可用语言:', i18nInstance?.locales)
  console.log('默认语言:', i18nInstance?.defaultLocale)
  console.log('策略:', i18nInstance?.strategy)
    console.log('当前路由:', route.path)
  console.log('localePath 测试:', localePath('/'))
  
  // 检查 i18n 实例的完整性
  console.log('i18n 实例检查:', {
    hasI18n: !!i18nInstance,
    hasSetLocale: typeof i18nInstance?.setLocale === 'function',
    hasLocale: !!i18nInstance?.locale,
    hasLocales: !!i18nInstance?.locales,
    hasDefaultLocale: !!i18nInstance?.defaultLocale
  })
  
  // 测试翻译功能
  console.log('翻译测试:')
  console.log('  $t("nav.home"):', $t('nav.home'))
  console.log('  $t("nav.about"):', $t('nav.about'))
  console.log('  $t("common.getInTouch"):', $t('common.getInTouch'))
  
  // 检查 t 函数
  console.log('t 函数检查:', {
    hasT: typeof t === 'function',
    tType: typeof t,
    tResult: t('nav.home')
  })
  
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.language-switcher')) {
      isLanguageMenuOpen.value = false
    }
  })
  
  console.log('=== AppHeader 初始化完成 ===')
})
</script>
