import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { parseRSSFeed, cleanHTMLContent, fetchWechatArticleContent } from '@/lib/rss'
import { analyzeArticle } from '@/lib/claude'
import { withRetry } from '@/lib/retry'
import type { Subscription } from '@/types/database'

// 验证 CRON_SECRET
function validateCronSecret(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization')
  const expectedSecret = process.env.CRON_SECRET

  if (!expectedSecret) {
    console.warn('CRON_SECRET not configured')
    return false
  }

  return authHeader === `Bearer ${expectedSecret}`
}

export async function POST(request: NextRequest) {
  // 验证调用来源
  if (!validateCronSecret(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createServiceClient()
  const results = {
    success: true,
    fetched: 0,
    analyzed: 0,
    errors: [] as string[],
  }

  try {
    // 1. 获取所有启用的订阅
    const { data: subscriptions, error: subError } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('is_active', true)

    if (subError) {
      throw new Error(`Failed to fetch subscriptions: ${subError.message}`)
    }

    if (!subscriptions || subscriptions.length === 0) {
      return NextResponse.json({
        ...results,
        message: 'No active subscriptions found',
      })
    }

    // 2. 遍历每个订阅，获取新文章
    for (const subscription of subscriptions as Subscription[]) {
      try {
        // 解析 RSS feed，只取最新 2 篇
        const allItems = await parseRSSFeed(subscription.rss_url)
        const items = allItems.slice(0, 2)
        console.log(
          `Fetched ${allItems.length} items from ${subscription.name}, processing latest ${items.length}`
        )

        for (const item of items) {
          // 检查文章是否已存在（根据 original_url 去重）
          const { data: existing } = await supabase
            .from('articles')
            .select('id')
            .eq('original_url', item.link)
            .single()

          if (existing) {
            continue // 文章已存在，跳过
          }

          results.fetched++

          // 获取文章内容：优先用 RSS 内容，没有则从微信原文抓取
          let cleanContent = cleanHTMLContent(item.content)

          if (!cleanContent || cleanContent.length < 100) {
            console.log(`Fetching content from original URL: ${item.link}`)
            cleanContent = await fetchWechatArticleContent(item.link)
          }

          // 如果还是没有内容，跳过这篇文章
          if (!cleanContent || cleanContent.length < 50) {
            console.warn(`Skipping article with no content: ${item.title}`)
            results.errors.push(`No content available for "${item.title}"`)
            continue
          }

          // 插入文章记录
          const { data: newArticle, error: insertError } = await supabase
            .from('articles')
            .insert({
              subscription_id: subscription.id,
              title: item.title,
              source: subscription.name,
              original_url: item.link,
              publish_time: new Date(item.pubDate).toISOString(),
              raw_content: cleanContent,
            })
            .select('id')
            .single()

          if (insertError) {
            results.errors.push(
              `Failed to insert article "${item.title}": ${insertError.message}`
            )
            continue
          }

          // 分析文章
          try {
            const analysis = await withRetry(() =>
              analyzeArticle(cleanContent)
            )

            // 更新分析结果
            await supabase
              .from('articles')
              .update({
                summary: analysis.summary,
                insights: analysis.insights,
                quotes: analysis.quotes,
                new_concepts: analysis.newConcepts || [],
                analyzed_at: new Date().toISOString(),
              })
              .eq('id', newArticle.id)

            results.analyzed++
          } catch (analyzeError) {
            // 分析失败，记录错误但不阻塞流程
            const errorMsg =
              analyzeError instanceof Error
                ? analyzeError.message
                : 'Unknown error'

            await supabase
              .from('articles')
              .update({ error_message: errorMsg })
              .eq('id', newArticle.id)

            results.errors.push(
              `Failed to analyze "${item.title}": ${errorMsg}`
            )
          }
        }
      } catch (feedError) {
        const errorMsg =
          feedError instanceof Error ? feedError.message : 'Unknown error'
        results.errors.push(
          `Failed to fetch feed for ${subscription.name}: ${errorMsg}`
        )
      }
    }

    return NextResponse.json(results)
  } catch (error) {
    console.error('Fetch articles failed:', error)
    return NextResponse.json(
      {
        ...results,
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
