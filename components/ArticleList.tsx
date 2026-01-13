'use client'

import { useState, useEffect, useMemo } from 'react'
import type { Article, ArticlesResponse } from '@/types/database'
import { ArticleCard } from './ArticleCard'
import { SourceFilter } from './SourceFilter'

export function ArticleList() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedSource, setSelectedSource] = useState<string | null>(null)
  const [hasMore, setHasMore] = useState(false)
  const [offset, setOffset] = useState(0)
  const [loadingMore, setLoadingMore] = useState(false)

  const limit = 20

  // 获取所有公众号列表
  const sources = useMemo(() => {
    const sourceSet = new Set(articles.map((a) => a.source))
    return Array.from(sourceSet).sort()
  }, [articles])

  // 初始加载
  useEffect(() => {
    fetchArticles(0, true)
  }, [selectedSource])

  const fetchArticles = async (newOffset: number, reset: boolean = false) => {
    try {
      if (reset) {
        setLoading(true)
        setError(null)
      } else {
        setLoadingMore(true)
      }

      const params = new URLSearchParams({
        limit: String(limit),
        offset: String(newOffset),
      })

      if (selectedSource) {
        params.set('source', selectedSource)
      }

      const res = await fetch(`/api/articles?${params}`)
      if (!res.ok) throw new Error('加载失败')

      const data: ArticlesResponse = await res.json()

      if (reset) {
        setArticles(data.data)
      } else {
        setArticles((prev) => [...prev, ...data.data])
      }

      setHasMore(data.hasMore)
      setOffset(newOffset + data.data.length)
    } catch (err) {
      setError(err instanceof Error ? err.message : '未知错误')
    } finally {
      setLoading(false)
      setLoadingMore(false)
    }
  }

  const handleLoadMore = () => {
    if (!loadingMore && hasMore) {
      fetchArticles(offset, false)
    }
  }

  const handleSourceChange = (source: string | null) => {
    setSelectedSource(source)
    setOffset(0)
  }

  // 加载状态 - 骨架屏
  if (loading) {
    return (
      <div className="space-y-6">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-cream border border-ink-faint/10 rounded p-6 md:p-8 animate-fade-in"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            {/* 元信息骨架 */}
            <div className="flex items-center gap-4 mb-4">
              <div className="h-8 w-28 skeleton" />
              <div className="w-1 h-1 rounded-full bg-ink-faint/30" />
              <div className="h-5 w-16 skeleton" />
            </div>
            {/* 标题骨架 */}
            <div className="h-7 w-4/5 skeleton mb-4" />
            {/* 摘要骨架 */}
            <div className="space-y-2 mb-5">
              <div className="h-5 w-full skeleton" />
              <div className="h-5 w-3/4 skeleton" />
            </div>
            {/* 金句骨架 */}
            <div className="pl-5 py-3 border-l-2 border-ink-faint/10 bg-paper-warm/30 rounded-r">
              <div className="h-4 w-2/3 skeleton" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  // 错误状态
  if (error) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-paper-warm border border-ink-faint/20 mb-6">
          <svg
            className="w-8 h-8 text-sienna"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
            />
          </svg>
        </div>
        <p className="text-ink-soft mb-6">{error}</p>
        <button
          onClick={() => fetchArticles(0, true)}
          className="btn-secondary group"
        >
          <svg
            className="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
            />
          </svg>
          重新加载
        </button>
      </div>
    )
  }

  // 空状态
  if (articles.length === 0) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-paper-warm border border-ink-faint/20 mb-6">
          <svg
            className="w-10 h-10 text-ink-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
            />
          </svg>
        </div>
        <h3 className="font-display text-xl text-ink mb-2">暂无文章</h3>
        <p className="text-ink-muted">
          等待 AI 分析更多公众号文章...
        </p>
      </div>
    )
  }

  return (
    <div>
      {/* 筛选器 */}
      <SourceFilter
        sources={sources}
        selected={selectedSource}
        onSelect={handleSourceChange}
      />

      {/* 文章列表 */}
      <div className="space-y-6">
        {articles.map((article, index) => (
          <ArticleCard key={article.id} article={article} index={index} />
        ))}
      </div>

      {/* 加载更多 */}
      {hasMore && (
        <div className="pt-12 text-center">
          <button
            onClick={handleLoadMore}
            disabled={loadingMore}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-paper-warm border border-ink-faint/20 rounded text-ink-soft hover:text-ink hover:border-ink-faint/40 hover:shadow-soft transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loadingMore ? (
              <>
                <svg
                  className="w-5 h-5 animate-spin text-amber"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span>加载中...</span>
              </>
            ) : (
              <>
                <span className="font-display tracking-wide">继续探索</span>
                <svg
                  className="w-5 h-5 transform group-hover:translate-y-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"
                  />
                </svg>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  )
}
