import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { TopBar } from './components/TopBar';
import { EditorialImage } from './components/EditorialImage';
import { PersuasionSection } from './components/PersuasionSection';
import {
  ItinerarySection,
  type DayTab,
  type DayTwoPace,
} from './components/ItinerarySection';
import { LookbookSection } from './components/LookbookSection';
import { StayEatBudgetSection } from './components/StayEatBudgetSection';
import { ChecklistSection } from './components/ChecklistSection';
import { DecisionModal } from './components/DecisionModal';
import {
  HERO_METRICS,
  IMAGES,
  type DayThreeCity,
  type ReturnPlan,
  type StayOption,
} from './data/lushanPlan';

export default function App() {
  const [returnPlan, setReturnPlan] = useState<ReturnPlan>('jan3');
  const [dayThreeCity, setDayThreeCity] = useState<DayThreeCity>('jingdezhen');
  const [activeDay, setActiveDay] = useState<DayTab>('day1');
  const [dayTwoPace, setDayTwoPace] = useState<DayTwoPace>('lazy');
  const [travelers, setTravelers] = useState<1 | 2>(2);
  const [selectedStayId, setSelectedStayId] =
    useState<StayOption['id']>('villa');
  const [decisionModalOpen, setDecisionModalOpen] = useState(false);

  const handleReturnPlanChange = (nextPlan: ReturnPlan) => {
    setReturnPlan(nextPlan);
    if (nextPlan === 'jan2' && activeDay === 'day4') {
      setActiveDay('day3');
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8F7F4] text-[#181A18]">
      <TopBar onOpenDecisionModal={() => setDecisionModalOpen(true)} />

      <main>
        {/* Hero Split Section */}
        <section className="mx-auto max-w-[1200px] px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Editorial Hierarchy */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-widest text-[#6B6963]">
                  12.31 — 01.02 / 01.03 · 雪山跨年 + 换城逛吃双方案
                </p>

                <h1 className="mt-5 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.15] tracking-tight text-[#181A18] text-balance">
                  把今年最后一场雪与倒数，留在云端之上的牯岭镇
                </h1>

                <p className="mt-6 max-w-xl text-base leading-[1.75] text-[#52504A]">
                  不连住两天山顶审美疲劳：12.31 乘 7 分钟索道上山住暖气雪镇喝热红酒跨年；1.1 上午观光车登顶含鄱口或大汉阳峰看云海，下午直接索道下山进城；1.2 在九江老街、景德镇陶溪川或南昌滕王阁换种画风逛吃——支持「2 号傍晚返」或「3 号睡醒返」两套节奏。
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#itinerary"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#B83B2A] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#A03223] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B2A]"
                >
                  <span>查看跨年 + 换城剧本</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href="#stay-budget"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-[#D4CFC3] bg-white px-5 py-3 text-sm font-medium text-[#181A18] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#181A18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B2A]"
                >
                  对比两套预算
                </a>
              </div>
            </div>

            {/* Right Column: Matching-Height Hero Photography Plate */}
            <div className="flex flex-col lg:col-span-6">
              <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-2xl bg-[#EAE7DF] lg:min-h-[460px]">
                <EditorialImage
                  src={IMAGES.heroSnowTown}
                  alt="冬日黄昏降雪中的庐山牯岭镇石砌老别墅与暖黄街灯"
                  aspectClass="h-full min-h-[340px] lg:min-h-[460px]"
                  imgClassName="object-cover object-[50%_78%] scale-[1.18] origin-bottom"
                  priority
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6">
                  <p className="text-xs font-medium text-[#F8F7F4]/90">
                    Fig. 00 — 牯岭镇 · 江西九江 · 海拔 1,164 米
                  </p>
                  <p className="mt-1 font-serif text-lg font-medium text-white">
                    12.31 住进暖气雪镇跨年，1.1 登完顶就进城换画风
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Metrics Strip Directly Below Hero Split */}
          <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-[#E5E2DA] py-6 lg:grid-cols-4">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label}>
                <dt className="text-xs text-[#6B6963]">{metric.label}</dt>
                <dd className="mt-1 font-mono text-xl font-semibold text-[#181A18] tabular-nums">
                  {metric.value}
                </dd>
                <dd className="mt-1 text-xs text-[#6B6963]">{metric.note}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Section 01: Persuasion + Weather Guarantee */}
        <PersuasionSection />

        {/* Section 02: Dual-Return + City Crossover Lazy Itinerary */}
        <ItinerarySection
          returnPlan={returnPlan}
          onChangeReturnPlan={handleReturnPlanChange}
          dayThreeCity={dayThreeCity}
          onChangeDayThreeCity={setDayThreeCity}
          activeDay={activeDay}
          onChangeDay={setActiveDay}
          dayTwoPace={dayTwoPace}
          onChangeDayTwoPace={setDayTwoPace}
        />

        {/* Section 03: INS Photo Lookbook */}
        <LookbookSection />

        {/* Section 04: Stay, Food & Budget */}
        <StayEatBudgetSection
          returnPlan={returnPlan}
          onChangeReturnPlan={handleReturnPlanChange}
          dayThreeCity={dayThreeCity}
          travelers={travelers}
          onChangeTravelers={setTravelers}
          selectedStayId={selectedStayId}
          onChangeStayId={setSelectedStayId}
        />

        {/* Section 05: Packing Checklist & Final Callout */}
        <ChecklistSection
          onOpenDecisionModal={() => setDecisionModalOpen(true)}
        />
      </main>

      <footer className="border-t border-[#E5E2DA] bg-[#F8F7F4] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 text-xs text-[#6B6963] sm:flex-row sm:items-center">
          <p className="font-serif text-sm font-medium text-[#181A18]">
            云端牯岭 · 庐山 12.31 懒人雪山跨年手册
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span>观光车咨询与预约以「一机游庐山」官方小程序为准</span>
            <span aria-hidden="true">·</span>
            <a
              href="#top"
              className="font-medium text-[#181A18] hover:text-[#B83B2A] hover:underline"
            >
              回到顶部
            </a>
          </div>
        </div>
      </footer>

      <DecisionModal
        isOpen={decisionModalOpen}
        onClose={() => setDecisionModalOpen(false)}
        returnPlan={returnPlan}
        dayThreeCity={dayThreeCity}
        travelers={travelers}
        selectedStayId={selectedStayId}
        dayTwoPace={dayTwoPace}
      />
    </div>
  );
}
