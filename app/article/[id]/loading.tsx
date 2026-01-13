export default function ArticleLoading() {
  return (
    <main className="min-h-screen">
      {/* 顶部装饰条 */}
      <div className="h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />

      {/* 返回导航骨架 */}
      <nav className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <div className="h-5 w-24 bg-border rounded animate-shimmer" />
        </div>
      </nav>

      {/* 文章内容区域骨架 */}
      <article className="max-w-3xl mx-auto px-6 py-12 md:py-16">
        {/* 文章头部骨架 */}
        <header className="mb-12 animate-fade-in">
          {/* 元信息骨架 */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-8 w-24 bg-border rounded-lg animate-shimmer" />
            <div className="h-5 w-32 bg-border/50 rounded animate-shimmer" />
          </div>

          {/* 标题骨架 */}
          <div className="space-y-3 mb-8">
            <div className="h-10 w-full bg-border rounded animate-shimmer" />
            <div className="h-10 w-3/4 bg-border rounded animate-shimmer" />
          </div>

          {/* 分隔线 */}
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <div className="w-4 h-4 bg-border/50 rounded animate-shimmer" />
            <div className="h-px flex-1 bg-border" />
          </div>
        </header>

        {/* 摘要卡片骨架 */}
        <section className="mb-12 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div className="relative p-6 md:p-8 bg-card rounded-2xl border border-border/50">
            <div className="absolute -top-3 left-6 h-6 w-16 bg-border rounded-full animate-shimmer" />
            <div className="space-y-3 pt-2">
              <div className="h-5 w-full bg-border/50 rounded animate-shimmer" />
              <div className="h-5 w-full bg-border/50 rounded animate-shimmer" />
              <div className="h-5 w-2/3 bg-border/50 rounded animate-shimmer" />
            </div>
          </div>
        </section>

        {/* 核心观点骨架 */}
        <section className="mb-12 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-border rounded-lg animate-shimmer" />
            <div className="h-6 w-24 bg-border rounded animate-shimmer" />
          </div>

          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative pl-8">
                <div className="absolute left-0 top-0 w-6 h-6 bg-border rounded-full animate-shimmer" />
                <div className="p-5 bg-card rounded-xl border border-border/50">
                  <div className="h-5 w-3/4 bg-border rounded mb-3 animate-shimmer" />
                  <div className="space-y-2">
                    <div className="h-4 w-full bg-border/50 rounded animate-shimmer" />
                    <div className="h-4 w-2/3 bg-border/50 rounded animate-shimmer" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 金句骨架 */}
        <section className="mb-12 animate-fade-in" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-border rounded-lg animate-shimmer" />
            <div className="h-6 w-24 bg-border rounded animate-shimmer" />
          </div>

          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="p-6 bg-background-warm rounded-xl border border-border/30">
                <div className="space-y-2 pl-4">
                  <div className="h-5 w-full bg-border/50 rounded animate-shimmer" />
                  <div className="h-5 w-4/5 bg-border/50 rounded animate-shimmer" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  )
}
