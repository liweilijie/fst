// WordPress utilities composable
// Helper functions for WordPress data processing

export const useWordPressUtils = () => {
  // Format WordPress date
  const formatDate = (dateString: string) => {
    if (!dateString) return ''
    
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch (error) {
      console.warn('Failed to format date:', dateString, error)
      return dateString
    }
  }
  
  // Clean excerpt by removing HTML tags
  const cleanExcerpt = (excerpt: string) => {
    if (!excerpt) return ''
    
    return excerpt
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, "'")
      .trim()
  }
  
  // Clean content by removing HTML tags (for display)
  const cleanContent = (content: string) => {
    if (!content) return ''
    
    return content
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, "'")
      .trim()
  }
  
  // Direct HTML renderer - trust WordPress source completely
  const renderHtml = (content: string) => {
    return content || ''
  }
  
  // Get excerpt with fallback
  const getExcerpt = (excerpt: string, content: string, maxLength = 150) => {
    const cleanExcerptText = cleanExcerpt(excerpt)
    if (cleanExcerptText) return cleanExcerptText
    
    const cleanContentText = cleanContent(content)
    if (cleanContentText.length <= maxLength) return cleanContentText
    
    return cleanContentText.substring(0, maxLength).trim() + '...'
  }
  
  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }
  
  // Get featured image with fallback
  const getFeaturedImage = (featuredImage: any, fallbackImage = '/images/project-1.jpg') => {
    if (featuredImage?.node?.sourceUrl) {
      return featuredImage.node.sourceUrl
    }
    return fallbackImage
  }
  
  // Get author name with fallback
  const getAuthorName = (author: any, fallbackName = 'Brikly Team') => {
    if (author?.node?.name) {
      return author.node.name
    }
    return fallbackName
  }
  
  // Get categories as string
  const getCategoriesString = (categories: any[]) => {
    if (!categories || !Array.isArray(categories.nodes)) return ''
    
    return categories.nodes
      .map((cat: any) => cat.name)
      .filter(Boolean)
      .join(', ')
  }
  
  // Get tags as string
  const getTagsString = (tags: any[]) => {
    if (!tags || !Array.isArray(tags.nodes)) return ''
    
    return tags.nodes
      .map((tag: any) => tag.name)
      .filter(Boolean)
      .join(', ')
  }
  
  return {
    formatDate,
    cleanExcerpt,
    cleanContent,
    renderHtml,
    getExcerpt,
    formatFileSize,
    getFeaturedImage,
    getAuthorName,
    getCategoriesString,
    getTagsString
  }
}
