import { ArticleList } from '@/components/ArticleList'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* 顶部装饰边框 */}
      <div className="h-1 bg-gradient-to-r from-transparent via-amber to-transparent opacity-60" />

      <div className="max-w-4xl mx-auto px-6 md:px-8">
        {/* 页眉区域 */}
        <header className="pt-16 md:pt-24 pb-12 md:pb-16 animate-fade-in-up">
          {/* 品牌标识 */}
          <div className="flex items-center gap-4 mb-10">
            {/* Logo */}
            <div className="relative">
              <div className="w-12 h-12 rounded bg-ink flex items-center justify-center shadow-medium">
                <svg
                  className="w-6 h-6 text-paper"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
            </div>

            {/* 品牌名 */}
            <div>
              <h2 className="font-display text-xl tracking-wide text-ink">
                Flow悦读
              </h2>
              <p className="text-xs text-ink-muted tracking-wider mt-0.5 font-editorial italic">
                Read with Flow
              </p>
            </div>
          </div>

          {/* 主标题区 */}
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl md:text-5xl text-ink leading-tight tracking-tight mb-6">
              让每一篇文章
              <br />
              <span className="text-amber-dark">值得你的时间</span>
            </h1>

            <p className="text-lg text-ink-soft leading-relaxed mb-8">
              AI 帮你先读一遍，提炼精华要点。
              <span className="text-ink-muted">快速判断，是否值得深读。</span>
            </p>

            {/* 装饰分隔 */}
            <div className="flex items-center gap-6">
              <div className="w-16 h-0.5 bg-gradient-to-r from-amber to-sienna rounded-full animate-expand-line" />
              <span className="text-ink-faint font-editorial text-sm">·</span>
              <div className="flex-1 h-px bg-gradient-to-r from-ink-faint/30 to-transparent" />
            </div>
          </div>
        </header>

        {/* 内容区域 */}
        <section className="pb-20">
          <ArticleList />
        </section>

        {/* 页脚 */}
        <footer className="border-t border-ink-faint/20 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* 品牌 */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-paper-warm border border-ink-faint/20 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-ink-muted"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <span className="text-sm text-ink-muted">Flow悦读</span>
            </div>

            {/* 标语 */}
            <p className="text-sm text-ink-muted font-editorial italic">
              "Reading should be a pleasure, not a burden."
            </p>
          </div>
        </footer>
      </div>
    </main>
  )
}
