interface TopBarProps {
  onOpenDecisionModal: () => void;
}

export function TopBar({ onOpenDecisionModal }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E2DA] bg-[#F8F7F4]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-lg font-semibold tracking-tight text-[#181A18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B83B2A]"
        >
          云端牯岭 · LUSHAN
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="手册目录"
          className="hidden items-center gap-7 text-sm font-medium text-[#52504A] md:flex"
        >
          <a
            href="#why-lushan"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#181A18] hover:underline hover:underline-offset-4"
          >
            为什么去
          </a>
          <a
            href="#itinerary"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#181A18] hover:underline hover:underline-offset-4"
          >
            懒人剧本
          </a>
          <a
            href="#lookbook"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#181A18] hover:underline hover:underline-offset-4"
          >
            雪景机位
          </a>
          <a
            href="#stay-budget"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#181A18] hover:underline hover:underline-offset-4"
          >
            住吃预算
          </a>
          <a
            href="#checklist"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#181A18] hover:underline hover:underline-offset-4"
          >
            行前清单
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenDecisionModal}
            className="min-h-[40px] cursor-pointer rounded-lg bg-[#181A18] px-4 py-2 text-xs font-medium text-[#F8F7F4] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B83B2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B2A]"
          >
            生成跨年决定书
          </button>
        </div>
      </div>
    </header>
  );
}
