import {
  DAY_ONE_STOPS,
  DAY_THREE_CITY_META,
  DAY_TWO_SUNRISE_EXTRA,
  getDayFourStops,
  getDayThreeStops,
  getDayTwoStops,
  IMAGES,
  type DayThreeCity,
  type ReturnPlan,
} from '../data/lushanPlan';
import { EditorialImage } from './EditorialImage';

export type DayTab = 'day1' | 'day2' | 'day3' | 'day4';
export type DayTwoPace = 'lazy' | 'sunrise';

interface ItinerarySectionProps {
  returnPlan: ReturnPlan;
  onChangeReturnPlan: (plan: ReturnPlan) => void;
  dayThreeCity: DayThreeCity;
  onChangeDayThreeCity: (city: DayThreeCity) => void;
  activeDay: DayTab;
  onChangeDay: (day: DayTab) => void;
  dayTwoPace: DayTwoPace;
  onChangeDayTwoPace: (pace: DayTwoPace) => void;
}

const CITY_OPTIONS: { id: DayThreeCity; label: string }[] = [
  { id: 'jiujiang', label: '九江市区 · 江边老街' },
  { id: 'jingdezhen', label: '景德镇 · 40min高铁陶艺' },
  { id: 'nanchang', label: '南昌市区 · 45min高铁烟火' },
];

export function ItinerarySection({
  returnPlan,
  onChangeReturnPlan,
  dayThreeCity,
  onChangeDayThreeCity,
  activeDay,
  onChangeDay,
  dayTwoPace,
  onChangeDayTwoPace,
}: ItinerarySectionProps) {
  const effectiveDay: DayTab =
    returnPlan === 'jan2' && activeDay === 'day4' ? 'day3' : activeDay;

  const baseDayTwo = getDayTwoStops(dayThreeCity);
  const dayTwoStops =
    dayTwoPace === 'sunrise'
      ? [DAY_TWO_SUNRISE_EXTRA, ...baseDayTwo.slice(1)]
      : baseDayTwo;

  const stops =
    effectiveDay === 'day1'
      ? DAY_ONE_STOPS
      : effectiveDay === 'day2'
        ? dayTwoStops
        : effectiveDay === 'day3'
          ? getDayThreeStops(dayThreeCity, returnPlan)
          : getDayFourStops(dayThreeCity);

  const cityMeta = DAY_THREE_CITY_META[dayThreeCity];

  const sideConfig = {
    day1: {
      image: IMAGES.nyeFireplace,
      alt: '12.31 牯岭老别墅壁炉热红酒跨年夜',
      caption: 'Fig. 02 — 12.31 跨年夜：山顶只住这一晚，把雪夜氛围一次拉满',
      aspect: 'aspect-[4/3]',
      steps: '8,100 步',
      transport: '索道 + 观光车',
      focus: '如琴湖踏雪 · 蓝调小镇 · 跨夜倒数',
      intensity: '极低（纯镇内闲逛）',
      summaryLabel: '12.31 跨年节奏总结',
    },
    day2: {
      image: IMAGES.rimePineRidge,
      alt: '01.01 含鄱口与五老峰元旦登顶雾凇云海',
      caption: 'Fig. 03 — 01.01 上午登顶云海，15:30 索道下山进城换画风',
      aspect: 'aspect-[4/3]',
      steps: dayTwoPace === 'lazy' ? '6,100 步' : '7,600 步',
      transport: '观光车 + 索道下山',
      focus: '含鄱口/大汉阳峰登顶 · 下午进市区',
      intensity: '中等偏轻（半天山上）',
      summaryLabel: '01.01 登顶转场总结',
    },
    day3: {
      image: IMAGES.cablecarClouds,
      alt: `01.02 ${cityMeta.label} 城市休闲漫游`,
      caption: `Fig. 04 — 01.02 不再爬山，切换「${cityMeta.label}」城市逛吃`,
      aspect: 'aspect-[16/10]',
      steps: '5,500 步',
      transport: cityMeta.transitNote,
      focus: cityMeta.cityFoodCostNote,
      intensity: '极低（平路街区 / 展馆）',
      summaryLabel: '01.02 换城节奏总结',
    },
    day4: {
      image: IMAGES.ruqinLakeSnow,
      alt: `01.03 从${cityMeta.label}睡到自然醒返程`,
      caption: `Fig. 05 — 01.03 睡醒吃顿本地早点，直接坐高铁回家不走回头路`,
      aspect: 'aspect-[3/4]',
      steps: '2,000 步',
      transport: '目的地直达高铁返程',
      focus: '自然醒 · 本地早点 · 午后高铁',
      intensity: '零负担（睡饱回家）',
      summaryLabel: '01.03 返程节奏总结',
    },
  }[effectiveDay];

  const dayTabs: { id: DayTab; label: string }[] = [
    { id: 'day1', label: '12.31 山顶跨年' },
    { id: 'day2', label: '01.01 登顶+下山' },
    { id: 'day3', label: '01.02 市区/换城游' },
    ...(returnPlan === 'jan3'
      ? [{ id: 'day4' as DayTab, label: '01.03 睡醒返程' }]
      : []),
  ];

  return (
    <section
      id="itinerary"
      className="border-t border-[#E5E2DA] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Top Header + Return Plan Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5E2DA] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-widest text-[#6B6963]">
              02 · 跨年住山顶 × 1号登顶下山 × 2号进城换画风
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#181A18] text-balance lg:text-4xl">
              山里绝不腻歪：1号登完顶就下山，2号彻底进市区
            </h2>
          </div>

          {/* Dual Return Plan Switcher */}
          <div
            role="tablist"
            aria-label="返程方案切换"
            className="flex flex-wrap items-center gap-1.5 self-start rounded-xl bg-[#EAE7DF] p-1 lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={returnPlan === 'jan2'}
              onClick={() => onChangeReturnPlan('jan2')}
              className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B2A] ${
                returnPlan === 'jan2'
                  ? 'bg-[#181A18] text-[#F8F7F4]'
                  : 'text-[#52504A] hover:text-[#181A18]'
              }`}
            >
              方案 A：2号傍晚返（3天2夜）
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={returnPlan === 'jan3'}
              onClick={() => onChangeReturnPlan('jan3')}
              className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B2A] ${
                returnPlan === 'jan3'
                  ? 'bg-[#B83B2A] text-white'
                  : 'text-[#52504A] hover:text-[#181A18]'
              }`}
            >
              方案 B：3号午后返（4天3夜）
            </button>
          </div>
        </div>

        {/* 01.02 City Selector Bar */}
        <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl bg-[#F8F7F4] p-4 lg:flex-row lg:items-center">
          <div className="text-xs leading-relaxed text-[#52504A]">
            <span className="font-semibold text-[#181A18]">
              选一个 1.1 下午下山后去逛的城市：
            </span>
            九江就在山脚最省心；高铁 40 分钟就能直达景德镇或南昌，完美治好连续看山的审美疲劳。
          </div>

          <div
            role="tablist"
            aria-label="第二天市区或跨城目的地选择"
            className="flex flex-wrap gap-1.5 rounded-lg bg-[#EAE7DF] p-1 shrink-0"
          >
            {CITY_OPTIONS.map((city) => {
              const isSelected = dayThreeCity === city.id;
              return (
                <button
                  key={city.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeDayThreeCity(city.id)}
                  className={`min-h-[40px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isSelected
                      ? 'bg-white text-[#181A18] shadow-sm'
                      : 'text-[#52504A] hover:text-[#181A18]'
                  }`}
                >
                  {city.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Day Selector Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E2DA] pb-4">
          <div
            role="tablist"
            aria-label="每日行程切换"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F2F0EA] p-1"
          >
            {dayTabs.map((tab) => {
              const isActive = effectiveDay === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeDay(tab.id)}
                  className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B2A] ${
                    isActive
                      ? 'bg-white text-[#181A18] shadow-sm'
                      : 'text-[#52504A] hover:text-[#181A18]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Day 2 Pace Selector */}
          {effectiveDay === 'day2' && (
            <div className="flex items-center gap-1.5 rounded-lg bg-[#EAE7DF] p-1">
              <button
                type="button"
                onClick={() => onChangeDayTwoPace('lazy')}
                className={`min-h-[40px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  dayTwoPace === 'lazy'
                    ? 'bg-white text-[#181A18] shadow-sm'
                    : 'text-[#52504A] hover:text-[#181A18]'
                }`}
              >
                09:00 自然醒·上午登顶
              </button>
              <button
                type="button"
                onClick={() => onChangeDayTwoPace('sunrise')}
                className={`min-h-[40px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  dayTwoPace === 'sunrise'
                    ? 'bg-[#B83B2A] text-white shadow-sm'
                    : 'text-[#52504A] hover:text-[#181A18]'
                }`}
              >
                06:35 含鄱口追日出
              </button>
            </div>
          )}
        </div>

        {/* Asymmetric 2-Column Editorial Layout */}
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12">
          <div className="divide-y divide-[#E5E2DA] lg:col-span-7">
            {stops.map((stop) => (
              <div
                key={`${effectiveDay}-${dayThreeCity}-${returnPlan}-${stop.time}`}
                className={`py-7 first:pt-2 ${
                  stop.highlight
                    ? 'my-2 rounded-xl border border-[#E5E2DA] bg-[#F8F7F4] px-5'
                    : ''
                }`}
              >
                <div className="flex flex-wrap items-baseline gap-4">
                  <span className="font-mono text-sm font-medium text-[#B83B2A] tabular-nums">
                    {stop.time}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#181A18]">
                    {stop.title}
                  </h3>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#6B6963] tabular-nums">
                  <span>{stop.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{stop.effort}</span>
                  <span aria-hidden="true">·</span>
                  <span>{stop.walkingSteps}</span>
                </div>

                <p className="mt-3 text-sm leading-7 text-[#3B3934]">
                  {stop.description}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[#6B6963]">
                  <span className="font-semibold text-[#181A18]">
                    懒人备忘：
                  </span>
                  {stop.lazyTip}
                </p>
              </div>
            ))}
          </div>

          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <EditorialImage
              src={sideConfig.image}
              alt={sideConfig.alt}
              caption={sideConfig.caption}
              aspectClass={sideConfig.aspect}
            />

            <div className="mt-8 border-t border-[#E5E2DA] pt-6">
              <p className="text-xs font-medium text-[#6B6963]">
                {sideConfig.summaryLabel}
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-6">
                <div>
                  <dt className="text-xs text-[#6B6963]">预计总步数</dt>
                  <dd className="mt-1 font-mono text-lg font-medium text-[#181A18] tabular-nums">
                    {sideConfig.steps}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B6963]">交通方式</dt>
                  <dd className="mt-1 text-sm font-medium text-[#181A18]">
                    {sideConfig.transport}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B6963]">核心体验</dt>
                  <dd className="mt-1 text-sm font-medium text-[#181A18]">
                    {sideConfig.focus}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B6963]">体力消耗</dt>
                  <dd className="mt-1 text-sm font-medium text-[#181A18]">
                    {sideConfig.intensity}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
