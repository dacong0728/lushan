import { useEffect, useState } from 'react';
import { ArrowUpRight, Mountain, X } from 'lucide-react';
import { PHOTO_SPOTS, type PhotoSpot } from '../data/lushanPlan';
import { EditorialImage } from './EditorialImage';

type SpotCategory = 'all' | 'snow' | 'peak' | 'nye';

const CATEGORIES: { id: SpotCategory; label: string }[] = [
  { id: 'all', label: '全部机位' },
  { id: 'snow', label: '看雪漫步' },
  { id: 'peak', label: '登高云海' },
  { id: 'nye', label: '小镇跨夜' },
];

export function LookbookSection() {
  const [filter, setFilter] = useState<SpotCategory>('all');
  const [selectedSpot, setSelectedSpot] = useState<PhotoSpot | null>(null);

  useEffect(() => {
    if (!selectedSpot) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedSpot(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSpot]);

  const visibleSpots =
    filter === 'all'
      ? PHOTO_SPOTS
      : PHOTO_SPOTS.filter((spot) => spot.category === filter);

  return (
    <section
      id="lookbook"
      className="border-t border-[#E5E2DA] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Header + Filter Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5E2DA] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-widest text-[#6B6963]">
              03 · INS 感冬日画册与出片机位
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#181A18] text-balance lg:text-4xl">
              不用摆拍硬凹，这 6 个机位自带冬日电影滤镜
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52504A]">
              点击任意卡片，查看精确光线时间、懒人直达方式与高质感穿搭配色。
            </p>
          </div>

          <div
            role="tablist"
            aria-label="机位类型筛选"
            className="flex flex-wrap gap-1.5 rounded-xl bg-[#EAE7DF] p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(category.id)}
                  className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B2A] ${
                    isActive
                      ? 'bg-white text-[#181A18] shadow-sm'
                      : 'text-[#52504A] hover:text-[#181A18]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleSpots.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => setSelectedSpot(spot)}
              className={`group flex cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B83B2A] ${
                filter === 'all' ? spot.spanClass : 'md:col-span-1'
              }`}
            >
              {spot.image ? (
                <EditorialImage
                  src={spot.image}
                  alt={spot.title}
                  aspectClass={
                    filter === 'all' ? spot.aspectClass : 'aspect-[4/3]'
                  }
                  imgClassName={`object-cover ${spot.imageCropClass ?? ''}`}
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col justify-between rounded-xl border border-[#E5E2DA] bg-white p-6 transition-colors duration-200 group-hover:border-[#181A18]">
                  <div className="flex items-center justify-between text-xs text-[#6B6963]">
                    <span>人文建筑机位</span>
                    <Mountain className="h-4 w-4 text-[#B83B2A]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-semibold text-[#181A18]">
                      红墙 · 花岗岩 · 雪松
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#52504A]">
                      {spot.framingTip}
                    </p>
                  </div>
                  <p className="text-xs text-[#6B6963]">
                    推荐色系：{spot.outfitPalette}
                  </p>
                </div>
              )}

              <div className="mt-3 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#181A18] transition-colors group-hover:text-[#B83B2A]">
                    {spot.title}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#6B6963]">
                    <span>{spot.subtitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{spot.bestTime}</span>
                  </div>
                </div>
                <ArrowUpRight
                  className="mt-1 h-4 w-4 shrink-0 text-[#6B6963] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B83B2A]"
                  strokeWidth={1.75}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox / Photo Guide Modal */}
      {selectedSpot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A18]/80 p-4 backdrop-blur-sm md:p-8"
          onClick={() => setSelectedSpot(null)}
        >
          <div
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-[#F8F7F4] shadow-2xl lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="关闭机位详情"
              onClick={() => setSelectedSpot(null)}
              className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#181A18] shadow-sm transition-colors hover:bg-[#181A18] hover:text-white focus-visible:outline-2 focus-visible:outline-[#B83B2A]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="bg-[#EAE7DF] lg:col-span-7">
              {selectedSpot.image ? (
                <img
                  src={selectedSpot.image}
                  alt={selectedSpot.title}
                  referrerPolicy="no-referrer"
                  className={`h-full min-h-[260px] w-full object-cover ${
                    selectedSpot.imageCropClass ?? ''
                  }`}
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col justify-center p-10">
                  <p className="text-xs tracking-widest text-[#6B6963]">
                    ARCHIVAL SPOT NOTE
                  </p>
                  <p className="mt-3 font-serif text-3xl font-semibold text-[#181A18]">
                    {selectedSpot.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#52504A]">
                    {selectedSpot.caption}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#B83B2A]">
                  机位拍摄指南
                </p>
                <h3
                  id="lightbox-title"
                  className="mt-2 font-serif text-2xl font-semibold text-[#181A18]"
                >
                  {selectedSpot.title}
                </h3>
                <p className="mt-1 text-xs text-[#6B6963]">
                  {selectedSpot.subtitle}
                </p>

                <dl className="mt-6 space-y-4 border-t border-[#E5E2DA] pt-5 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-[#181A18]">
                      最佳拍摄时段
                    </dt>
                    <dd className="mt-1 text-[#52504A] tabular-nums">
                      {selectedSpot.bestTime}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#181A18]">
                      懒人抵达方式
                    </dt>
                    <dd className="mt-1 text-[#52504A]">
                      {selectedSpot.transport}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#181A18]">
                      INS 穿搭配色建议
                    </dt>
                    <dd className="mt-1 text-[#52504A]">
                      {selectedSpot.outfitPalette}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#181A18]">
                      构图与取景心法
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#52504A]">
                      {selectedSpot.framingTip}
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="mt-6 border-t border-[#E5E2DA] pt-4 text-xs text-[#6B6963]">
                {selectedSpot.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
