import { useI18n } from '#app'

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

/**
 * 多语言感知的 fetch 封装
 */
export function useLocalizedFetch() {
  const { locale } = useI18n()

  /**
   * 执行多语言感知的 fetch 请求
   */
  async function localizedFetch<T = any>(
    url: string | URL | Request,
    options: LocalizedFetchOptions = {}
  ): Promise<LocalizedFetchResponse<T>> {
    const { locale: customLocale, headers = {}, ...fetchOptions } = options
    
    // 使用传入的语言或当前语言
    const currentLocale = customLocale || locale.value
    
    // 构建请求头
    const requestHeaders = new Headers(headers)
    
    // 添加语言相关的请求头
    if (currentLocale) {
      requestHeaders.set('Accept-Language', currentLocale)
      requestHeaders.set('X-Locale', currentLocale)
    }
    
    // 添加默认的请求头
    if (!requestHeaders.has('Content-Type')) {
      requestHeaders.set('Content-Type', 'application/json')
    }
    
    try {
      const response = await fetch(url, {
        ...fetchOptions,
        headers: requestHeaders,
      })
      
      // 检查响应状态
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      // 尝试解析 JSON 响应
      let data: T
      const contentType = response.headers.get('content-type')
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json()
      } else {
        // 如果不是 JSON，返回文本
        data = await response.text() as T
      }
      
      return {
        data,
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        ok: response.ok,
      }
    } catch (error) {
      console.error('Localized fetch error:', error)
      throw error
    }
  }

  /**
   * GET 请求
   */
  async function get<T = any>(
    url: string,
    options: Omit<LocalizedFetchOptions, 'method'> = {}
  ): Promise<LocalizedFetchResponse<T>> {
    return localizedFetch<T>(url, {
      method: 'GET',
      ...options,
    })
  }

  /**
   * POST 请求
   */
  async function post<T = any>(
    url: string,
    body?: any,
    options: Omit<LocalizedFetchOptions, 'method' | 'body'> = {}
  ): Promise<LocalizedFetchResponse<T>> {
    return localizedFetch<T>(url, {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
      ...options,
    })
  }

  /**
   * PUT 请求
   */
  async function put<T = any>(
    url: string,
    body?: any,
    options: Omit<LocalizedFetchOptions, 'method' | 'body'> = {}
  ): Promise<LocalizedFetchResponse<T>> {
    return localizedFetch<T>(url, {
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
      ...options,
    })
  }

  /**
   * DELETE 请求
   */
  async function del<T = any>(
    url: string,
    options: Omit<LocalizedFetchOptions, 'method'> = {}
  ): Promise<LocalizedFetchResponse<T>> {
    return localizedFetch<T>(url, {
      method: 'DELETE',
      ...options,
    })
  }

  /**
   * PATCH 请求
   */
  async function patch<T = any>(
    url: string,
    body?: any,
    options: Omit<LocalizedFetchOptions, 'method' | 'body'> = {}
  ): Promise<LocalizedFetchResponse<T>> {
    return localizedFetch<T>(url, {
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
      ...options,
    })
  }

  /**
   * 上传文件
   */
  async function upload<T = any>(
    url: string,
    formData: FormData,
    options: Omit<LocalizedFetchOptions, 'method' | 'body'> = {}
  ): Promise<LocalizedFetchResponse<T>> {
    const { headers = {}, ...fetchOptions } = options
    
    // 移除 Content-Type，让浏览器自动设置
    const requestHeaders = new Headers(headers)
    requestHeaders.delete('Content-Type')
    
    return localizedFetch<T>(url, {
      method: 'POST',
      body: formData,
      headers: requestHeaders,
      ...fetchOptions,
    })
  }

  /**
   * 带重试的请求
   */
  async function withRetry<T = any>(
    fetchFn: () => Promise<LocalizedFetchResponse<T>>,
    maxRetries: number = 3,
    delay: number = 1000
  ): Promise<LocalizedFetchResponse<T>> {
    let lastError: Error
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await fetchFn()
      } catch (error) {
        lastError = error as Error
        
        if (attempt === maxRetries) {
          throw lastError
        }
        
        // 等待一段时间后重试
        await new Promise(resolve => setTimeout(resolve, delay * attempt))
      }
    }
    
    throw lastError!
  }

  /**
   * 并发请求
   */
  async function concurrent<T = any>(
    requests: Array<() => Promise<LocalizedFetchResponse<T>>>,
    maxConcurrent: number = 5
  ): Promise<LocalizedFetchResponse<T>[]> {
    const results: LocalizedFetchResponse<T>[] = []
    const executing: Promise<void>[] = []
    
    for (const request of requests) {
      const promise = request().then(result => {
        results.push(result)
      })
      
      executing.push(promise)
      
      if (executing.length >= maxConcurrent) {
        await Promise.race(executing)
        executing.splice(executing.findIndex(p => p === promise), 1)
      }
    }
    
    await Promise.all(executing)
    return results
  }

  return {
    // 基础方法
    fetch: localizedFetch,
    get,
    post,
    put,
    delete: del,
    patch,
    upload,
    
    // 高级功能
    withRetry,
    concurrent,
    
    // 当前语言
    locale: locale.value,
  }
}

/**
 * 创建特定语言的 fetch 实例
 */
export function createLocalizedFetch(locale: string) {
  return useLocalizedFetch().fetch.bind(null, undefined, { locale })
}

/**
 * 语言特定的 API 端点构建器
 */
export function useLocalizedAPI() {
  const { locale } = useI18n()
  
  /**
   * 构建带语言前缀的 API URL
   */
  function buildLocalizedURL(path: string, customLocale?: string): string {
    const currentLocale = customLocale || locale.value
    const baseURL = process.env.NODE_ENV === 'production' 
      ? 'https://your-domain.com' 
      : 'http://localhost:3000'
    
    if (currentLocale && currentLocale !== 'en') {
      return `${baseURL}/${currentLocale}${path}`
    }
    
    return `${baseURL}${path}`
  }
  
  /**
   * 构建 WordPress API URL
   */
  function buildWordPressURL(path: string, customLocale?: string): string {
    const currentLocale = customLocale || locale.value
    const baseURL = 'http://theodore.test' // 从配置中获取
    
    if (currentLocale && currentLocale !== 'en') {
      return `${baseURL}/${currentLocale}${path}`
    }
    
    return `${baseURL}${path}`
  }
  
  return {
    buildLocalizedURL,
    buildWordPressURL,
    currentLocale: locale.value,
  }
}
