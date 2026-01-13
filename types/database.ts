// Supabase 数据库类型定义

export interface Subscription {
  id: string
  name: string
  rss_url: string
  created_at: string
  is_active: boolean
}

export interface Insight {
  point: string
  evidence: string
}

export interface NewConcept {
  term: string
  explanation: string
}

export interface Article {
  id: string
  subscription_id: string | null
  title: string
  source: string
  original_url: string
  publish_time: string
  raw_content: string | null
  summary: string | null
  insights: Insight[] | null
  quotes: string[] | null
  new_concepts: NewConcept[] | null
  analyzed_at: string | null
  created_at: string
  error_message: string | null
}

// API 响应类型
export interface ArticlesResponse {
  data: Article[]
  total: number
  hasMore: boolean
}

// 分析结果类型（Claude API 返回）
export interface AnalysisResult {
  summary: string
  insights: Insight[]
  quotes: string[]
  newConcepts: NewConcept[]
}
