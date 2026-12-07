import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import {
  BASE_MOUNTAIN_ITEMS,
  DAY_THREE_CITY_META,
  STAY_OPTIONS,
  type DayThreeCity,
  type ReturnPlan,
  type StayOption,
} from '../data/lushanPlan';
import type { DayTwoPace } from './ItinerarySection';

interface DecisionModalProps {
  isOpen: boolean;
  onClose: () => void;
  returnPlan: ReturnPlan;
  dayThreeCity: DayThreeCity;
  travelers: 1 | 2;
  selectedStayId: StayOption['id'];
  dayTwoPace: DayTwoPace;
}

export function DecisionModal({
  isOpen,
  onClose,
  returnPlan,
  dayThreeCity,
  travelers,
  selectedStayId,
  dayTwoPace,
}: DecisionModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const stay =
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
    stay.nightlyBase +
    cityHotelTotal +
    cityTransitAndTickets +
    foodTotal;
  const perPerson = Math.round(grandTotal / travelers);

  const dateText =
    returnPlan === 'jan2'
      ? '12.31 — 01.02（3天2夜 · 2号傍晚返）'
      : '12.31 — 01.03（4天3夜 · 3号午后返）';

  const summaryText = [
    '2026–2027 庐山跨年 + 市区换城懒人决定书',
    `方案与日期：${dateText}`,
    `同行人数：${travelers} 人`,
    `12.31 山顶跨年（住1晚）：${stay.name}（${stay.area}）`,
    `01.01 登顶与下山：${dayTwoPace === 'lazy' ? '09:00 自然醒·含鄱口/大汉阳峰登顶' : '06:35 含鄱口日出·五老峰登顶'}，15:30 索道下山`,
    `01.02 换城逛吃：${cityMeta.label}（${returnPlan === 'jan2' ? '下午直接高铁返程' : '再住一晚，1.3 午后高铁返程'}）`,
    `预计人均预算：¥${perPerson}（不含各地往返大高铁）`,
  ].join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="decision-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A18]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-[#F8F7F4] p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="关闭决定书"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#52504A] transition-colors hover:bg-[#EAE7DF] hover:text-[#181A18]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs font-medium tracking-widest text-[#B83B2A]">
          TRIP CONFIRMATION · 12.31
        </p>
        <h3
          id="decision-modal-title"
          className="mt-2 font-serif text-2xl font-semibold text-[#181A18]"
        >
          我的雪山跨年 + 换城慢游决定书
        </h3>
        <p className="mt-1 text-xs text-[#6B6963]">
          只住山顶 12.31 一晚，1.1 登顶下午即下山进城，全程不审美疲劳。
        </p>

        <dl className="mt-6 divide-y divide-[#E5E2DA] border-y border-[#E5E2DA] text-sm">
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[#6B6963]">返程方案</dt>
            <dd className="font-mono font-medium text-[#181A18] tabular-nums text-right">
              {dateText}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[#6B6963]">12.31 山顶住 1 晚</dt>
            <dd className="font-medium text-[#181A18] text-right">
              {stay.name}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[#6B6963]">01.01 登顶与下山</dt>
            <dd className="font-medium text-[#181A18] text-right">
              {dayTwoPace === 'lazy'
                ? '09:00 登顶 · 15:30 索道下山'
                : '06:35 日出登顶 · 15:30 下山'}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[#6B6963]">01.02 市区/换城</dt>
            <dd className="font-medium text-[#181A18] text-right">
              {cityMeta.label}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[#6B6963]">预计人均花销</dt>
            <dd className="font-mono text-base font-semibold text-[#B83B2A] tabular-nums">
              ¥{perPerson} / 人（{travelers}人）
            </dd>
          </div>
        </dl>

        <div className="mt-6 rounded-xl border border-[#E5E2DA] bg-white p-4 text-xs leading-relaxed text-[#52504A]">
          <p className="font-semibold text-[#181A18]">现在只需要做三步：</p>
          <p className="mt-1.5">
            1. 锁好 12.31 牯岭镇地暖房（1晚）和 1.1 起{cityMeta.label}酒店；2. 买好去程「庐山站」车票{dayThreeCity !== 'jiujiang' ? '与 1.1 下午短途换城高铁' : ''}；3. 预约门票与索道，准备出发跨年！
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-medium text-[#52504A] hover:text-[#181A18]"
          >
            继续调整方案
          </button>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-[#181A18] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#B83B2A]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>已复制发给旅伴</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>复制方案发给旅伴</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
