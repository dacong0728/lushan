import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CHECKLIST_ITEMS, type ChecklistItem } from '../data/lushanPlan';

interface ChecklistSectionProps {
  onOpenDecisionModal: () => void;
}

const GROUP_LABELS: Record<ChecklistItem['group'], string> = {
  wear: '穿衣出片指南',
  gear: '保暖防滑神器',
  booking: '预约与避坑',
};

export function ChecklistSection({ onOpenDecisionModal }: ChecklistSectionProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>(() =>
    CHECKLIST_ITEMS.filter((item) => item.defaultChecked).map((item) => item.id),
  );
  const [copied, setCopied] = useState(false);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleCopyMemo = async () => {
    const lines = [
      '【12.31 - 01.01 庐山懒人跨年行前清单】',
      ...CHECKLIST_ITEMS.map((item) => {
        const mark = checkedIds.includes(item.id) ? '[已准备]' : '[待准备]';
        return `${mark} ${item.label}`;
      }),
      '核心口诀：高铁庐山站 → 7分钟交通索道上山 → 90元观光车穿梭 → 住牯岭镇地暖房',
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const groups: ChecklistItem['group'][] = ['wear', 'gear', 'booking'];

  return (
    <section
      id="checklist"
      className="border-t border-[#E5E2DA] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5E2DA] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-widest text-[#6B6963]">
              05 · 行前确认与懒人避坑
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#181A18] text-balance lg:text-4xl">
              只带对的，不带重的：9 件小事保你舒舒服服跨年
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs text-[#6B6963] tabular-nums">
              已就绪 {checkedIds.length} / {CHECKLIST_ITEMS.length} 项
            </span>
            <button
              type="button"
              onClick={handleCopyMemo}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[#181A18] bg-white px-4 py-2 text-xs font-medium text-[#181A18] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#181A18] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B2A]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#B83B2A]" />
                  <span>已复制清单</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>复制备忘清单</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {groups.map((group) => {
            const items = CHECKLIST_ITEMS.filter((item) => item.group === group);
            return (
              <div key={group} className="space-y-4">
                <h3 className="border-b border-[#E5E2DA] pb-3 font-serif text-xl font-semibold text-[#181A18]">
                  {GROUP_LABELS[group]}
                </h3>

                <div className="space-y-3">
                  {items.map((item) => {
                    const isChecked = checkedIds.includes(item.id);
                    return (
                      <label
                        key={item.id}
                        className="flex cursor-pointer items-start gap-3.5 rounded-xl border border-[#E5E2DA] bg-white p-4 transition-colors duration-150 hover:border-[#A8A49B]"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleItem(item.id)}
                          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#B83B2A]"
                        />
                        <div>
                          <span
                            className={`block text-sm font-medium leading-snug ${
                              isChecked
                                ? 'text-[#6B6963] line-through'
                                : 'text-[#181A18]'
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="mt-1.5 block text-xs leading-relaxed text-[#6B6963]">
                            {item.detail}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Final Persuasion Callout */}
        <div className="mt-16 flex flex-col items-start justify-between gap-8 rounded-2xl bg-[#181A18] p-8 text-[#F8F7F4] md:flex-row md:items-center md:p-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-widest text-[#D6D2C9]">
              写给还在犹豫的你
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-white text-balance md:text-3xl">
              与其在城市人挤人倒数，不如去海拔 1164 米的雪夜里醒来
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#D6D2C9]">
              不用攻略做到头秃，也不用苦行拉练。现在订好 12.31 的地暖房间与车票，剩下的交给牯岭镇的雪、含鄱口的云海和那杯热红酒。
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDecisionModal}
            className="min-h-[44px] cursor-pointer rounded-lg bg-[#B83B2A] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#A03223] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            生成我的 12.31 决定书
          </button>
        </div>
      </div>
    </section>
  );
}
