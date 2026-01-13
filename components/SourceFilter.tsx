'use client'

interface SourceFilterProps {
  sources: string[]
  selected: string | null
  onSelect: (source: string | null) => void
}

export function SourceFilter({ sources, selected, onSelect }: SourceFilterProps) {
  if (sources.length === 0) return null

  return (
    <div className="mb-10 animate-fade-in">
      {/* 标题 */}
      <div className="flex items-center gap-4 mb-5">
        <span className="text-sm text-ink-muted tracking-wide">
          按来源筛选
        </span>
        <div className="flex-1 h-px bg-gradient-to-r from-ink-faint/20 to-transparent" />
      </div>

      {/* 筛选按钮组 */}
      <div className="flex flex-wrap gap-3">
        {/* 全部按钮 */}
        <button
          onClick={() => onSelect(null)}
          className={`px-4 py-2 text-sm rounded transition-all duration-300 ${
            selected === null
              ? 'bg-ink text-paper shadow-soft'
              : 'bg-paper-warm text-ink-light border border-ink-faint/10 hover:border-ink-faint/30 hover:text-ink'
          }`}
        >
          全部
        </button>

        {/* 公众号按钮 */}
        {sources.map((source, index) => (
          <button
            key={source}
            onClick={() => onSelect(source)}
            className={`px-4 py-2 text-sm rounded transition-all duration-300 animate-fade-in-left ${
              selected === source
                ? 'bg-amber text-white shadow-soft'
                : 'bg-paper-warm text-ink-light border border-ink-faint/10 hover:border-amber/30 hover:text-amber-dark'
            }`}
            style={{ animationDelay: `${index * 40}ms` }}
          >
            {source}
          </button>
        ))}
      </div>

      {/* 当前筛选提示 */}
      {selected && (
        <div className="mt-5 flex items-center gap-3 text-sm animate-fade-in">
          <span className="text-ink-muted">正在查看</span>
          <span className="font-display text-amber-dark">{selected}</span>
          <span className="text-ink-muted">的文章</span>
          <button
            onClick={() => onSelect(null)}
            className="ml-2 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-ink-muted bg-paper-warm border border-ink-faint/10 rounded hover:border-ink-faint/30 hover:text-ink transition-all duration-200"
          >
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            清除筛选
          </button>
        </div>
      )}
    </div>
  )
}
