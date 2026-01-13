import Link from 'next/link'
import type { Article } from '@/types/database'

interface ArticleCardProps {
  article: Article
  index?: number
}

export function ArticleCard({ article, index = 0 }: ArticleCardProps) {
  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

    if (diffHours < 1) return '刚刚'
    if (diffHours < 24) return `${diffHours} 小时前`
    if (diffDays < 7) return `${diffDays} 天前`
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
  }

  // 格式化日期为完整格式
  const formatFullDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <Link
      href={`/article/${article.id}`}
      className="group block animate-fade-in-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <article className="relative bg-cream border border-ink-faint/10 rounded p-6 md:p-8 transition-all duration-300 ease-out-expo hover:shadow-medium hover:border-ink-faint/20 hover:-translate-y-0.5">
        {/* 左侧装饰线 */}
        <div className="absolute left-0 top-8 bottom-8 w-0.5 bg-gradient-to-b from-transparent via-amber/0 to-transparent group-hover:via-amber transition-all duration-500" />

        {/* 元信息行 */}
        <div className="flex items-center gap-4 mb-4">
          {/* 来源标签 */}
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-paper-warm border border-ink-faint/10 rounded-sm text-sm text-ink-light">
            <svg
              className="w-3.5 h-3.5 text-ink-muted"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
              />
            </svg>
            {article.source}
          </span>

          {/* 分隔点 */}
          <span className="w-1 h-1 rounded-full bg-ink-faint" />

          {/* 时间 */}
          <time
            className="text-sm text-ink-muted"
            title={formatFullDate(article.publish_time)}
          >
            {formatDate(article.publish_time)}
          </time>
        </div>

        {/* 文章标题 */}
        <h2 className="font-display text-xl md:text-2xl text-ink leading-snug mb-4 group-hover:text-amber-dark transition-colors duration-300">
          {article.title}
        </h2>

        {/* 摘要 */}
        {article.summary && (
          <p className="text-base text-ink-soft leading-relaxed line-clamp-3 mb-5">
            {article.summary}
          </p>
        )}

        {/* 金句预览 */}
        {article.quotes && article.quotes.length > 0 && (
          <blockquote className="relative pl-5 py-3 border-l-2 border-amber/30 bg-paper-warm/50 rounded-r">
            {/* 引号装饰 */}
            <span className="absolute -top-2 left-2 font-editorial text-3xl text-ink-faint leading-none select-none">
              "
            </span>
            <p className="text-sm text-ink-light leading-relaxed line-clamp-2 italic pl-3">
              {article.quotes[0]}
            </p>
          </blockquote>
        )}

        {/* 底部阅读提示 */}
        <div className="mt-6 flex items-center justify-between">
          {/* 阅读更多 */}
          <span className="flex items-center gap-2 text-sm text-ink-muted group-hover:text-amber-dark transition-colors duration-300">
            <span>阅读详情</span>
            <svg
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </span>

          {/* 序号装饰 */}
          <span className="font-editorial text-xs text-ink-faint tracking-wider">
            No. {String(index + 1).padStart(2, '0')}
          </span>
        </div>
      </article>
    </Link>
  )
}
