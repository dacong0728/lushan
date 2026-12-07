import { useState } from 'react';
import {
  PERSUASION_PILLARS,
  WEATHER_SCENARIOS,
  type WeatherScenario,
} from '../data/lushanPlan';

export function PersuasionSection() {
  const [selectedWeather, setSelectedWeather] =
    useState<WeatherScenario['id']>('rime');

  const activeScenario =
    WEATHER_SCENARIOS.find((item) => item.id === selectedWeather) ??
    WEATHER_SCENARIOS[0];

  return (
    <section
      id="why-lushan"
      className="border-t border-[#E5E2DA] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Editorial Kicker + Headline */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-[#6B6963]">
            01 · 说服你的四个真相
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#181A18] text-balance lg:text-4xl">
            不是去冰天雪地吃苦，是把跨年搬进有地暖的云端雪镇
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52504A]">
            很多人犹豫冬天去名山跨年，无非担心三件事：太累走不动、山顶没吃的住得冷、万一没下雪白跑一趟。庐山恰恰用独特的“山顶城镇”形态，把这三个痛点一次解决。
          </p>
        </div>

        {/* 4 Editorial Pillars — Hairline grid, zero nested cards */}
        <div className="mt-12 grid gap-x-10 gap-y-10 border-t border-[#E5E2DA] pt-10 md:grid-cols-2">
          {PERSUASION_PILLARS.map((pillar) => (
            <article key={pillar.index} className="flex flex-col">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-medium text-[#B83B2A] tabular-nums">
                  {pillar.index}.
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#181A18]">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-[#52504A]">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>

        {/* Interactive Weather Guarantee Switcher */}
        <div className="mt-16 rounded-2xl border border-[#E5E2DA] bg-white p-6 md:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E5E2DA] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium text-[#6B6963]">
                万一 12.31 没下大雪怎么办 · 三种天气保底剧本
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#181A18] text-balance">
                点击切换气象状态，看你实际会收获什么
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="气象场景切换"
              className="flex flex-wrap gap-1.5 rounded-xl bg-[#F2F0EA] p-1"
            >
              {WEATHER_SCENARIOS.map((scenario) => {
                const isActive = scenario.id === selectedWeather;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedWeather(scenario.id)}
                    className={`min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B2A] ${
                      isActive
                        ? 'bg-white text-[#181A18] shadow-sm'
                        : 'text-[#52504A] hover:text-[#181A18]'
                    }`}
                  >
                    {scenario.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#B83B2A] tabular-nums">
                {activeScenario.probability}
              </p>
              <h4 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#181A18] text-balance">
                {activeScenario.headline}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-[#52504A]">
                {activeScenario.atmosphere}
              </p>
            </div>

            <div className="grid gap-6 border-t border-[#E5E2DA] pt-6 sm:grid-cols-2 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <p className="text-xs font-semibold text-[#181A18]">
                  视觉与出片亮点
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#52504A]">
                  {activeScenario.viewHighlight}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#181A18]">
                  懒人微调建议
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#52504A]">
                  {activeScenario.lazyAdjustment}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
