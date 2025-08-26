<template>
  <div class="p-8">
    <h1 class="text-2xl font-bold mb-4">简单语言测试</h1>
    
    <div class="mb-4">
      <p><strong>当前语言:</strong> {{ $i18n.locale }}</p>
      <p><strong>语言变量:</strong> {{ locale }}</p>
    </div>
    
    <div class="mb-4 space-x-2">
      <button @click="setEnglish" class="px-4 py-2 bg-blue-500 text-white rounded">
        英文
      </button>
      <button @click="setChinese" class="px-4 py-2 bg-green-500 text-white rounded">
        中文
      </button>
    </div>
    
    <div class="mb-4">
      <p><strong>翻译测试:</strong> {{ $t('nav.home') }}</p>
    </div>
    
    <div class="mb-4">
      <p><strong>路由测试:</strong> {{ localePath('/') }}</p>
    </div>
  </div>
</template>

<script setup>
const { locale } = useI18n()
const { localePath } = useLocalePath()

function setEnglish() {
  console.log('设置英文')
  locale.value = 'en'
}

function setChinese() {
  console.log('设置中文')
  locale.value = 'zh'
}

watch(locale, (newVal, oldVal) => {
  console.log(`语言从 ${oldVal} 变为 ${newVal}`)
})

onMounted(() => {
  console.log('页面加载，当前语言:', locale.value)
})
</script>
