import Parser from 'rss-parser'

const parser = new Parser({
  customFields: {
    item: ['content:encoded', 'description'],
  },
})

export interface RSSItem {
  title: string
  link: string
  pubDate: string
  content: string
}

/**
 * 从微信公众号原文链接获取文章正文
 * @param url 微信文章链接
 * @returns 文章正文内容
 */
export async function fetchWechatArticleContent(url: string): Promise<string> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const html = await response.text()

    // 提取 js_content 中的正文内容
    const contentMatch = html.match(/<div[^>]*id="js_content"[^>]*>([\s\S]*?)<\/div>\s*<script/i)
    if (contentMatch) {
      return cleanHTMLContent(contentMatch[1])
    }

    // 备用：尝试提取 rich_media_content
    const richMediaMatch = html.match(/<div[^>]*class="rich_media_content[^"]*"[^>]*>([\s\S]*?)<\/div>\s*<\/div>/i)
    if (richMediaMatch) {
      return cleanHTMLContent(richMediaMatch[1])
    }

    // 如果都没找到，返回空
    console.warn(`Could not extract content from: ${url}`)
    return ''
  } catch (error) {
    console.error(`Failed to fetch article content: ${url}`, error)
    return ''
  }
}

/**
 * 解析 RSS feed 并返回文章列表
 * @param feedUrl RSS feed 地址
 * @returns 文章列表
 */
export async function parseRSSFeed(feedUrl: string): Promise<RSSItem[]> {
  try {
    const feed = await parser.parseURL(feedUrl)

    return feed.items.map((item) => {
      const itemAny = item as unknown as Record<string, string>
      return {
        title: item.title || '无标题',
        link: item.link || '',
        pubDate: item.pubDate || new Date().toISOString(),
        // 优先使用 content:encoded，其次是 content，最后是 description
        content:
          itemAny['content:encoded'] ||
          item.content ||
          item.contentSnippet ||
          itemAny.description ||
          '',
      }
    })
  } catch (error) {
    console.error(`Failed to parse RSS feed: ${feedUrl}`, error)
    throw error
  }
}

/**
 * 清理 HTML 内容，提取纯文本
 * 保留段落结构，移除标签
 */
export function cleanHTMLContent(html: string): string {
  // 简单的 HTML 清理
  return html
    // 移除 script 和 style 标签及其内容
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    // 将 br 和块级元素转换为换行
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/?(p|div|h[1-6]|li|tr)[^>]*>/gi, '\n')
    // 移除所有其他 HTML 标签
    .replace(/<[^>]+>/g, '')
    // 解码 HTML 实体
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    // 清理多余空白
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}
