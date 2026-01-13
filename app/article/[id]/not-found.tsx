import Link from 'next/link'

export default function ArticleNotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      {/* 顶部装饰条 */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber to-transparent opacity-60" />

      <div className="text-center px-6 animate-fade-in-up">
        {/* 图标 */}
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-paper-warm border border-ink-faint/20 mb-8">
          <svg
            className="w-12 h-12 text-ink-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
            />
          </svg>
        </div>

        {/* 标题 */}
        <h1 className="font-display text-3xl text-ink mb-4">
          文章未找到
        </h1>

        {/* 描述 */}
        <p className="text-ink-muted mb-8 max-w-md mx-auto">
          抱歉，您访问的文章不存在或已被删除。
        </p>

        {/* 返回按钮 */}
        <Link
          href="/"
          className="group inline-flex items-center gap-3 px-6 py-3.5 bg-ink text-paper rounded font-display tracking-wide hover:bg-ink-soft transition-colors duration-200 shadow-soft"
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
    </main>
  )
}
