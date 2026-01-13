import { NextRequest, NextResponse } from 'next/server'
import { analyzeArticle } from '@/lib/claude'
import { withRetry } from '@/lib/retry'
import { createServiceClient } from '@/lib/supabase'

interface AnalyzeRequest {
  content: string
  title: string
  source: string
  original_url: string
  article_id?: string // 可选，如果提供则更新现有文章
}

export async function POST(request: NextRequest) {
  try {
    const body: AnalyzeRequest = await request.json()

    // 验证必填字段
    if (!body.content || !body.title || !body.source || !body.original_url) {
      return NextResponse.json(
        { error: 'Missing required fields: content, title, source, original_url' },
        { status: 400 }
      )
    }

    // 调用 Claude API 进行分析（带重试）
    const result = await withRetry(() => analyzeArticle(body.content))

    // 如果提供了 article_id，更新现有记录
    if (body.article_id) {
      const supabase = createServiceClient()
      const { error: updateError } = await supabase
        .from('articles')
        .update({
          summary: result.summary,
          insights: result.insights,
          quotes: result.quotes,
          analyzed_at: new Date().toISOString(),
          error_message: null,
        })
        .eq('id', body.article_id)

      if (updateError) {
        console.error('Failed to update article:', updateError)
      }
    }

    return NextResponse.json({
      success: true,
      result,
    })
  } catch (error) {
    console.error('Analysis failed:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Analysis failed',
      },
      { status: 500 }
    )
  }
}
