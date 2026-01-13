import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import type { Article, ArticlesResponse } from '@/types/database'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const source = searchParams.get('source')
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    const supabase = createServiceClient()

    // 构建查询
    let query = supabase
      .from('articles')
      .select('*', { count: 'exact' })
      .not('analyzed_at', 'is', null) // 只返回已分析的文章
      .order('publish_time', { ascending: false })
      .range(offset, offset + limit - 1)

    // 按公众号筛选
    if (source) {
      query = query.eq('source', source)
    }

    const { data, error, count } = await query

    if (error) {
      console.error('Supabase query error:', error)
      return NextResponse.json(
        { error: 'Failed to fetch articles' },
        { status: 500 }
      )
    }

    const response: ArticlesResponse = {
      data: (data as Article[]) || [],
      total: count || 0,
      hasMore: (count || 0) > offset + limit,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
