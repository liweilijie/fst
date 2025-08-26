export default defineNuxtPlugin(async (nuxtApp) => {
  // 预加载所有语言文件
  console.log('🔄 i18n 插件启动，预加载语言文件...')
  
  try {
    // 预加载英文
    const enMessages = await import('../locales/en.json')
    console.log('✅ 英文语言文件加载完成')
    
    // 预加载中文
    const zhMessages = await import('../locales/zh.json')
    console.log('✅ 中文语言文件加载完成')
    
    // 将语言文件添加到 i18n 实例
    if (nuxtApp.$i18n) {
      nuxtApp.$i18n.setLocaleMessage('en', enMessages.default)
      nuxtApp.$i18n.setLocaleMessage('zh', zhMessages.default)
      console.log('✅ 所有语言文件已添加到 i18n 实例')
    }
    
    console.log('🎉 i18n 插件初始化完成')
  } catch (error) {
    console.error('❌ i18n 插件初始化失败:', error)
  }
})
