import {
  BASE_MOUNTAIN_ITEMS,
  DAY_THREE_CITY_META,
  FOOD_ITEMS,
  STAY_OPTIONS,
  type DayThreeCity,
  type ReturnPlan,
  type StayOption,
} from '../data/lushanPlan';

interface StayEatBudgetSectionProps {
  returnPlan: ReturnPlan;
  onChangeReturnPlan: (plan: ReturnPlan) => void;
  dayThreeCity: DayThreeCity;
  travelers: 1 | 2;
  onChangeTravelers: (count: 1 | 2) => void;
  selectedStayId: StayOption['id'];
  onChangeStayId: (id: StayOption['id']) => void;
}

export function StayEatBudgetSection({
  returnPlan,
  onChangeReturnPlan,
  dayThreeCity,
  travelers,
  onChangeTravelers,
  selectedStayId,
  onChangeStayId,
}: StayEatBudgetSectionProps) {
  const activeStay =
    STAY_OPTIONS.find((item) => item.id === selectedStayId) ?? STAY_OPTIONS[0];
  const cityMeta = DAY_THREE_CITY_META[dayThreeCity];

  const cityNightUnit =
    dayThreeCity === 'jiujiang' ? 320 : dayThreeCity === 'jingdezhen' ? 380 : 360;
  const cityNights = returnPlan === 'jan2' ? 1 : 2;
  const cityHotelTotal = cityNightUnit * cityNights;

  const cityTransitAndTickets = cityMeta.extraTicketCost * travelers;
  const foodTotal = (returnPlan === 'jan2' ? 420 : 560) * travelers;

  const mountainPerPerson = BASE_MOUNTAIN_ITEMS.reduce(
    (sum, item) => sum + item.unitCost,
    0,
  );

  const grandTotal =
    mountainPerPerson * travelers +
    activeStay.nightlyBase +
    cityHotelTotal +
    cityTransitAndTickets +
    foodTotal;
  const perPersonEffective = Math.round(grandTotal / travelers);

  return (
    <section
      id="stay-budget"
      className="border-t border-[#E5E2DA] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-[#6B6963]">
            04 · 住在壁炉旁，吃进热气里
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#181A18] text-balance lg:text-4xl">
            12.31 住山顶 1 晚 + 1.1 起住市区酒店的透明预算表
          </h2>
        </div>

        {/* 3 Stay Vibes */}
        <div className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold text-[#181A18]">
              12.31 牯岭镇跨年住宿（仅住 1 晚 · 点击计入预算）
            </h3>
            <p className="text-xs text-[#6B6963]">
              1.1 晚上起入住{cityMeta.label}，房价便宜一半且暖气更稳
            </p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {STAY_OPTIONS.map((stay) => {
              const isSelected = stay.id === selectedStayId;
              return (
                <button
                  key={stay.id}
                  type="button"
                  onClick={() => onChangeStayId(stay.id)}
                  className={`flex cursor-pointer flex-col justify-between rounded-xl border p-6 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B2A] ${
                    isSelected
                      ? 'border-[#181A18] bg-[#F8F7F4]'
                      : 'border-[#E5E2DA] bg-white hover:border-[#A8A49B]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-[#6B6963]">{stay.area}</span>
                      <span
                        className={`font-medium ${
                          isSelected ? 'text-[#B83B2A]' : 'text-[#6B6963]'
                        }`}
                      >
                        {isSelected ? '已选方案' : '点击选用'}
                      </span>
                    </div>

                    <h4 className="mt-2 font-serif text-xl font-semibold text-[#181A18]">
                      {stay.name}
                    </h4>
                    <p className="mt-1 font-mono text-sm font-medium text-[#181A18] tabular-nums">
                      {stay.priceRange}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[#B83B2A]">
                      {stay.vibe}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#52504A]">
                      {stay.whyPick}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-[#E5E2DA] pt-3 text-xs leading-relaxed text-[#6B6963]">
                    <span className="font-semibold text-[#181A18]">
                      订房避坑：
                    </span>
                    {stay.mustCheck}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Food + Interactive Budget Split */}
        <div className="mt-16 grid gap-12 border-t border-[#E5E2DA] pt-14 lg:grid-cols-12">
          {/* Left: Food Guide */}
          <div className="lg:col-span-5">
            <h3 className="font-serif text-2xl font-semibold text-[#181A18]">
              从山顶暖锅吃到市区夜市
            </h3>
            <p className="mt-2 text-sm text-[#52504A]">
              山顶吃石耳鸡汤与热红酒，1.1 傍晚下山进城立刻解锁地道赣菜与早茶。
            </p>

            <div className="mt-6 divide-y divide-[#E5E2DA]">
              {FOOD_ITEMS.map((food) => (
                <div key={food.name} className="py-4 first:pt-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-serif text-lg font-semibold text-[#181A18]">
                      {food.name}
                    </h4>
                    <span className="font-mono text-xs text-[#6B6963] tabular-nums shrink-0">
                      {food.priceNote}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#B83B2A]">{food.tag}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#52504A]">
                    {food.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Budget Table */}
          <div className="rounded-2xl border border-[#E5E2DA] bg-[#F8F7F4] p-6 md:p-8 lg:col-span-7">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E5E2DA] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#181A18]">
                    全周期懒人预算试算
                  </h3>
                  <p className="mt-1 text-xs text-[#6B6963]">
                    当前 1.2 目的地：{cityMeta.label}（不含往返大高铁）
                  </p>
                </div>

                <div className="flex items-center gap-1 rounded-xl bg-[#EAE7DF] p-1">
                  <button
                    type="button"
                    onClick={() => onChangeTravelers(1)}
                    className={`min-h-[40px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      travelers === 1
                        ? 'bg-white text-[#181A18] shadow-sm'
                        : 'text-[#52504A] hover:text-[#181A18]'
                    }`}
                  >
                    1 人独行
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeTravelers(2)}
                    className={`min-h-[40px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      travelers === 2
                        ? 'bg-white text-[#181A18] shadow-sm'
                        : 'text-[#52504A] hover:text-[#181A18]'
                    }`}
                  >
                    2 人同行（摊房费）
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-1.5 self-start rounded-xl bg-[#EAE7DF] p-1">
                <button
                  type="button"
                  onClick={() => onChangeReturnPlan('jan2')}
                  className={`min-h-[40px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    returnPlan === 'jan2'
                      ? 'bg-[#181A18] text-white'
                      : 'text-[#52504A] hover:text-[#181A18]'
                  }`}
                >
                  方案 A · 2号晚返（3天2夜）
                </button>
                <button
                  type="button"
                  onClick={() => onChangeReturnPlan('jan3')}
                  className={`min-h-[40px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    returnPlan === 'jan3'
                      ? 'bg-[#B83B2A] text-white'
                      : 'text-[#52504A] hover:text-[#181A18]'
                  }`}
                >
                  方案 B · 3号午后返（4天3夜）
                </button>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-[#E5E2DA]">
                  {BASE_MOUNTAIN_ITEMS.map((item) => (
                    <tr key={item.name}>
                      <td className="py-3.5 pr-4">
                        <div className="font-medium text-[#181A18]">
                          {item.name}
                        </div>
                        <div className="mt-0.5 text-xs text-[#6B6963]">
                          {item.note}
                        </div>
                      </td>
                      <td className="py-3.5 text-right font-mono text-sm text-[#181A18] tabular-nums whitespace-nowrap">
                        ¥{item.unitCost * travelers}
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td className="py-3.5 pr-4">
                      <div className="font-medium text-[#181A18]">
                        12.31 山顶跨年住宿（{activeStay.name}）
                      </div>
                      <div className="mt-0.5 text-xs text-[#6B6963]">
                        仅住 12.31 这一晚 · {activeStay.area}
                      </div>
                    </td>
                    <td className="py-3.5 text-right font-mono text-sm text-[#181A18] tabular-nums whitespace-nowrap">
                      ¥{activeStay.nightlyBase}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4">
                      <div className="font-medium text-[#181A18]">
                        01.01 起山下市区住宿（{cityNights}晚）
                      </div>
                      <div className="mt-0.5 text-xs text-[#6B6963]">
                        {cityMeta.hotelNote}
                      </div>
                    </td>
                    <td className="py-3.5 text-right font-mono text-sm text-[#181A18] tabular-nums whitespace-nowrap">
                      ¥{cityHotelTotal}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4">
                      <div className="font-medium text-[#181A18]">
                        1.1 跨城短途动车 / 市区景点打车预估
                      </div>
                      <div className="mt-0.5 text-xs text-[#6B6963]">
                        {cityMeta.transitNote}
                      </div>
                    </td>
                    <td className="py-3.5 text-right font-mono text-sm text-[#181A18] tabular-nums whitespace-nowrap">
                      ¥{cityTransitAndTickets}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4">
                      <div className="font-medium text-[#181A18]">
                        全周期餐饮、热红酒、早茶与伴手礼
                      </div>
                      <div className="mt-0.5 text-xs text-[#6B6963]">
                        {cityMeta.cityFoodCostNote}
                      </div>
                    </td>
                    <td className="py-3.5 text-right font-mono text-sm text-[#181A18] tabular-nums whitespace-nowrap">
                      ¥{foodTotal}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#181A18]/20 pt-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs text-[#6B6963]">
                  预计人均花费（{returnPlan === 'jan2' ? '3天2夜' : '4天3夜'} ·{' '}
                  {travelers === 2 ? '双人摊房费' : '单人独住'}）
                </p>
                <p className="mt-1 font-mono text-3xl font-semibold text-[#B83B2A] tabular-nums">
                  ¥{perPersonEffective}
                  <span className="ml-1.5 text-xs font-normal text-[#6B6963]">
                    / 人
                  </span>
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-[#6B6963]">行程总计</p>
                <p className="mt-0.5 font-mono text-lg font-medium text-[#181A18] tabular-nums">
                  ¥{grandTotal}（{travelers} 人）
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
