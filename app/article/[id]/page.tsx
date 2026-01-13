import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createServiceClient } from '@/lib/supabase'
import type { Article } from '@/types/database'
import CopyButton from '@/components/CopyButton'

interface PageProps {
  params: Promise<{ id: string }>
}

async function getArticle(id: string): Promise<Article | null> {
  const supabase = createServiceClient()

  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !data) {
    return null
  }

  return data as Article
}

export default async function ArticlePage({ params }: PageProps) {
  const { id } = await params
  const article = await getArticle(id)

  if (!article) {
    notFound()
  }

  // 格式化日期
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <main className="min-h-screen">
      {/* 顶部装饰条 */}
      <div className="h-1 bg-gradient-to-r from-transparent via-amber to-transparent opacity-60" />

      {/* 返回导航 */}
      <nav className="sticky top-0 z-40 bg-paper/90 backdrop-blur-sm border-b border-ink-faint/10">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink transition-colors duration-200"
          >
            <svg
              className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            <span>返回首页</span>
          </Link>
        </div>
      </nav>

      {/* 文章内容区域 */}
      <article className="max-w-3xl mx-auto px-6 py-12 md:py-16">
        {/* 文章头部 */}
        <header className="mb-12 animate-fade-in-up">
          {/* 元信息 */}
          <div className="flex items-center gap-4 mb-6">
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
            <span className="w-1 h-1 rounded-full bg-ink-faint" />
            <time className="text-sm text-ink-muted">
              {formatDate(article.publish_time)}
            </time>
          </div>

          {/* 标题 */}
          <h1 className="font-display text-3xl md:text-4xl text-ink leading-tight tracking-tight mb-8">
            {article.title}
          </h1>

          {/* 装饰分隔线 */}
          <div className="flex items-center gap-6">
            <div className="w-12 h-0.5 bg-gradient-to-r from-amber to-sienna rounded-full" />
            <span className="font-editorial text-sm text-ink-faint italic">Summary</span>
            <div className="flex-1 h-px bg-gradient-to-r from-ink-faint/20 to-transparent" />
          </div>
        </header>

        {/* AI 摘要卡片 */}
        {article.summary && (
          <section
            className="mb-14 animate-fade-in-up"
            style={{ animationDelay: '100ms' }}
          >
            <div className="relative bg-cream border border-ink-faint/10 rounded p-6 md:p-8 shadow-soft">
              {/* 标签 */}
              <div className="absolute -top-3 left-6 px-4 py-1 bg-ink text-paper text-xs font-medium tracking-wide rounded-sm shadow-soft">
                AI 摘要
              </div>

              {/* 复制按钮 */}
              <div className="absolute top-4 right-4">
                <CopyButton text={article.summary} />
              </div>

              <p className="text-lg text-ink leading-loose pt-3 pr-16">
                {article.summary}
              </p>
            </div>
          </section>
        )}

        {/* 核心观点 */}
        {article.insights && article.insights.length > 0 && (
          <section
            className="mb-14 animate-fade-in-up"
            style={{ animationDelay: '200ms' }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded bg-paper-warm border border-ink-faint/10 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-amber-dark"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
                  />
                </svg>
              </div>
              <h2 className="font-display text-xl text-ink tracking-wide">
                核心观点
              </h2>
            </div>

            <div className="space-y-6">
              {article.insights.map((insight, index) => (
                <div
                  key={index}
                  className="group relative pl-10 animate-fade-in-up"
                  style={{ animationDelay: `${250 + index * 80}ms` }}
                >
                  {/* 连接线 */}
                  {index < article.insights!.length - 1 && (
                    <div className="absolute left-4 top-10 bottom-0 w-px bg-gradient-to-b from-ink-faint/30 to-transparent" />
                  )}

                  {/* 序号 */}
                  <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-ink text-paper text-sm font-medium flex items-center justify-center shadow-soft">
                    {index + 1}
                  </div>

                  {/* 内容卡片 */}
                  <div className="relative bg-cream border border-ink-faint/10 rounded p-5 hover:shadow-soft transition-shadow duration-300">
                    {/* 复制按钮 */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <CopyButton text={`${insight.point}\n\n${insight.evidence}`} />
                    </div>

                    <p className="font-display text-base text-ink mb-3 pr-16 leading-relaxed">
                      {insight.point}
                    </p>
                    <p className="text-sm text-ink-light leading-relaxed">
                      {insight.evidence}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 金句摘录 */}
        {article.quotes && article.quotes.length > 0 && (
          <section
            className="mb-14 animate-fade-in-up"
            style={{ animationDelay: '300ms' }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded bg-paper-warm border border-ink-faint/10 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-amber-dark"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
                  />
                </svg>
              </div>
              <h2 className="font-display text-xl text-ink tracking-wide">
                金句摘录
              </h2>
            </div>

            <div className="space-y-5">
              {article.quotes.map((quote, index) => (
                <blockquote
                  key={index}
                  className="group relative pl-6 py-5 pr-5 border-l-2 border-amber/40 bg-paper-warm/50 rounded-r hover:border-amber transition-colors duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${350 + index * 60}ms` }}
                >
                  {/* 引号装饰 */}
                  <span className="absolute -top-2 left-3 font-editorial text-4xl text-ink-faint/50 leading-none select-none">
                    "
                  </span>

                  {/* 复制按钮 */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <CopyButton text={quote} />
                  </div>

                  <p className="text-base text-ink-soft italic leading-loose pl-3 pr-12">
                    {quote}
                  </p>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {/* 新概念 */}
        {article.new_concepts && article.new_concepts.length > 0 && (
          <section
            className="mb-14 animate-fade-in-up"
            style={{ animationDelay: '400ms' }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded bg-paper-warm border border-ink-faint/10 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-amber-dark"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                  />
                </svg>
              </div>
              <h2 className="font-display text-xl text-ink tracking-wide">
                新概念
              </h2>
            </div>

            <div className="space-y-4">
              {article.new_concepts.map((concept, index) => (
                <div
                  key={index}
                  className="group flex items-start gap-4 p-4 bg-cream border border-ink-faint/10 rounded hover:shadow-soft transition-shadow duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${450 + index * 60}ms` }}
                >
                  {/* 术语标签 */}
                  <span className="shrink-0 px-3 py-1.5 bg-amber/10 text-amber-dark text-sm font-display tracking-wide rounded">
                    {concept.term}
                  </span>

                  {/* 解释 */}
                  <p className="flex-1 text-sm text-ink-soft leading-relaxed pt-1">
                    {concept.explanation}
                  </p>

                  {/* 复制按钮 */}
                  <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <CopyButton text={`${concept.term}：${concept.explanation}`} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 底部操作区 */}
        <footer
          className="pt-10 border-t border-ink-faint/20 animate-fade-in-up"
          style={{ animationDelay: '500ms' }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            {/* 阅读原文按钮 */}
            <a
              href={article.original_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-6 py-3.5 bg-ink text-paper rounded font-display tracking-wide hover:bg-ink-soft transition-colors duration-200 shadow-soft hover:shadow-medium"
            >
              <span>阅读原文</span>
              <svg
                className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
            </a>

            {/* 返回列表 */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-amber-dark transition-colors duration-200"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
              <span>查看更多文章</span>
            </Link>
          </div>
        </footer>
      </article>

      {/* 页脚 */}
      <div className="max-w-3xl mx-auto px-6 pb-16">
        <div className="pt-10 border-t border-ink-faint/10">
          <div className="flex items-center justify-center gap-3 text-sm text-ink-muted">
            <span>Flow悦读</span>
            <span className="text-amber">·</span>
            <span className="font-editorial italic">让阅读更轻松</span>
          </div>
        </div>
      </div>
    </main>
  )
}

// 生成页面元数据
export async function generateMetadata({ params }: PageProps) {
  const { id } = await params
  const article = await getArticle(id)

  if (!article) {
    return {
      title: '文章未找到 - Flow悦读',
    }
  }

  return {
    title: `${article.title} - Flow悦读`,
    description: article.summary || `来自 ${article.source} 的文章`,
  }
}
