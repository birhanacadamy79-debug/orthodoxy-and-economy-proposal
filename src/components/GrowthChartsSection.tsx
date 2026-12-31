import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { quarterlyChartData } from '../data/proposalData';
import { chartMetricThemes, pillarThemes } from '../theme/colors';

interface GrowthChartsSectionProps {
  onNavigate: (id: string) => void;
}

const quarterMilestones = [
  {
    q: 'ሩብ 1',
    period: 'ጥር–መጋቢት 2019',
    title: 'መሠረት መጣል',
    summary: 'የ5ኛው አመራር ስያሜ፣ ቻርተር ፊርማ፣ ውሂብ ጎታ፣ ምልመላና የ1ኛ ዙር ሥልጠና።',
    gate: 'ሕጋዊ ግምገማ ካልተጠናቀቀ ሰፊ ምዝገባ አይጀመርም።',
    theme: pillarThemes[1],
  },
  {
    q: 'ሩብ 2',
    period: 'ሚያዝያ–ሰኔ 2019',
    title: 'ሙሉ ትግበራ',
    summary: 'ማረጋገጫ ምልክት፣ የሥራ ማመልከቻ፣ 2ኛ የሥልጠና ዙር፣ RFQ ሙከራና የአዳማ ዳሰሳ።',
    gate: 'የቅሬታ ምላሽ 85%+ እና 100+ የተረጋገጡ ዝርዝሮች።',
    theme: pillarThemes[2],
  },
  {
    q: 'ሩብ 3',
    period: 'ሐምሌ 2019–መስከረም 2020',
    title: 'ማስፋፋት',
    summary: 'የመጀመሪያ ክልል ከተማ፣ የዋጋ ገጽ፣ እንግሊዝኛ ስሪትና 1ኛ የዲያስፖራ ቻፕተር።',
    gate: 'የ1ኛው ከተማ ሙከራ ውጤት ከተገመገመ በኋላ ቀጣዩ።',
    theme: pillarThemes[3],
  },
  {
    q: 'ሩብ 4',
    period: 'ጥቅምት–ታኅሣሥ 2020',
    title: 'ማጽናት',
    summary: 'PWA፣ 4ኛ ሥልጠና ዙር፣ 2ኛ/3ኛ የዲያስፖራ ቻፕተር፣ ኦዲትና የ2ኛ ዓመት ዕቅድ።',
    gate: 'ዓመታዊ ግምገማ በግልጽ ለአባላት።',
    theme: pillarThemes[4],
  },
];

export function GrowthChartsSection({ onNavigate }: GrowthChartsSectionProps) {
  const [selectedKey, setSelectedKey] = useState(quarterlyChartData[0].key);
  const [activeQ, setActiveQ] = useState<number>(0);

  const metric =
    quarterlyChartData.find((m) => m.key === selectedKey) ?? quarterlyChartData[0];
  const metricTheme = chartMetricThemes[metric.key] ?? pillarThemes[3];
  const maxVal = Math.max(...metric.values.map((v) => v.value), 1);
  const startVal = metric.values[0].value;
  const endVal = metric.values[metric.values.length - 1].value;
  const growthMultiple = (endVal / Math.max(startVal, 1)).toFixed(1);

  return (
    <section
      id="growth"
      className="scroll-mt-20 border-b border-[#DFD8CA] bg-gradient-to-br from-[#F0F4FE]/60 via-[#FAF8F4] to-[#EFFAF7]/60"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-[#2548A8] mb-2">
              የ1ኛ ዓመት የሩብ ዓመት ግቦች · Year 1 Growth Trajectory
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
              ከመሠረት እስከ ሰፊ መስፋፋት የሚታይ ዕድገት
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#465365] leading-relaxed">
              ከሩብ 1 እስከ ሩብ 4 ያለውን ድምር የዕድገት ግብ በቀለማት የደመቀ ግራፍ ይመልከቱ።
            </p>
          </div>
          <button
            onClick={() => onNavigate('ch-18')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#2548A8] hover:text-[#0F6B5B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>ሙሉ የ1 ዓመት ዕቅድ (ምዕራፍ 18)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Color-Coded Metric Tabs */}
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#FFFFFF] border border-[#DFD8CA] rounded-xl mb-8 shadow-xs">
          {quarterlyChartData.map((item) => {
            const isSelected = item.key === selectedKey;
            const tabTheme = chartMetricThemes[item.key] ?? pillarThemes[3];
            return (
              <button
                key={item.key}
                onClick={() => setSelectedKey(item.key)}
                className={`relative px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected ? 'text-[#FFFFFF] font-semibold' : 'text-[#465365] hover:text-[#0F2942]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="growth-metric-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    style={{
                      background: `linear-gradient(135deg, ${tabTheme.gradientFrom}, ${tabTheme.gradientTo})`,
                    }}
                    className="absolute inset-0 rounded-lg"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Multi-Color Bar Chart Panel */}
          <div
            style={{ borderColor: metricTheme.border }}
            className="lg:col-span-7 bg-[#FFFFFF] border rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
              <div>
                <h3
                  className="font-display text-lg font-bold"
                  style={{ color: metricTheme.solid }}
                >
                  {metric.label}
                </h3>
                <p className="text-xs text-[#667385] mt-0.5">
                  ድምር የሩብ ዓመት ግብ (ጥር 2019 – ታኅሣሥ 2020)
                </p>
              </div>
              <div
                style={{ backgroundColor: metricTheme.softBg, borderColor: metricTheme.border }}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg border"
              >
                <TrendingUp className="w-4 h-4" style={{ color: metricTheme.solid }} />
                <span
                  className="font-mono-num text-sm font-bold"
                  style={{ color: metricTheme.solid }}
                >
                  {growthMultiple}× ዕድገት
                </span>
              </div>
            </div>

            <div className="relative mt-8 grid grid-cols-4 gap-3 sm:gap-6 items-end h-56 sm:h-64">
              {/* Subtle horizontal chart guide lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-6 bottom-12 flex flex-col justify-between"
              >
                {[0, 1, 2, 3].map((line) => (
                  <div
                    key={line}
                    className="w-full border-t border-dashed border-[#DFD8CA]/80"
                  />
                ))}
              </div>
              {metric.values.map((v, idx) => {
                const heightPct = Math.max(12, Math.round((v.value / maxVal) * 100));
                const isFocused = activeQ === idx;
                const opacityRatio = 0.62 + idx * 0.13;
                return (
                  <button
                    key={v.q}
                    type="button"
                    onClick={() => setActiveQ(idx)}
                    onMouseEnter={() => setActiveQ(idx)}
                    className="relative z-10 group h-full flex flex-col justify-end items-center text-center cursor-pointer focus-visible:outline-none"
                  >
                    <motion.span
                      key={`${metric.key}-${v.q}-val`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, delay: idx * 0.05 }}
                      className="font-mono-num text-base sm:text-xl font-bold mb-2 transition-transform group-hover:-translate-y-0.5"
                      style={{ color: isFocused ? metricTheme.solid : '#0F2942' }}
                    >
                      {v.value.toLocaleString()}
                    </motion.span>
                    <div
                      style={{
                        backgroundColor: metricTheme.softBg,
                        borderColor: isFocused ? metricTheme.solid : metricTheme.border,
                      }}
                      className="w-full max-w-[96px] h-full flex items-end rounded-t-xl border-x border-t overflow-hidden transition-colors shadow-xs"
                    >
                      <motion.div
                        key={`${metric.key}-${v.q}-bar`}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: heightPct / 100 }}
                        transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                          transformOrigin: 'bottom',
                          background: `linear-gradient(to top, ${metricTheme.gradientFrom}, ${metricTheme.gradientTo})`,
                          opacity: isFocused ? 1 : opacityRatio,
                        }}
                        className="w-full h-full transition-opacity"
                      />
                    </div>
                    <div className="mt-3">
                      <div
                        className="text-xs sm:text-sm font-bold transition-colors"
                        style={{ color: isFocused ? metricTheme.solid : '#0F2942' }}
                      >
                        {v.q}
                      </div>
                      <div className="text-[11px] text-[#667385] hidden sm:block">{v.label}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Distinctly Colored Quarter Milestone Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {quarterMilestones.map((m, idx) => {
              const isOpen = activeQ === idx;
              return (
                <button
                  key={m.q}
                  type="button"
                  onClick={() => setActiveQ(idx)}
                  style={{
                    background: isOpen
                      ? `linear-gradient(135deg, ${m.theme.gradientFrom}, ${m.theme.gradientTo})`
                      : '#FFFFFF',
                    borderColor: isOpen ? m.theme.solid : m.theme.border,
                  }}
                  className={`text-left p-4 sm:p-5 rounded-xl border transition-all cursor-pointer ${
                    isOpen ? 'text-[#FFFFFF] shadow-md' : 'text-[#1A2230] hover:shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="font-mono-num text-xs font-bold"
                        style={{ color: isOpen ? '#FFFFFF' : m.theme.solid }}
                      >
                        {m.q}
                      </span>
                      <span className="font-display text-sm sm:text-base font-bold">
                        {m.title}
                      </span>
                    </div>
                    <span
                      className="text-[11px] font-mono-num"
                      style={{ color: isOpen ? 'rgba(255,255,255,0.85)' : '#667385' }}
                    >
                      {m.period}
                    </span>
                  </div>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-2.5 text-xs sm:text-[13px] text-white/95 leading-relaxed">
                          {m.summary}
                        </p>
                        <div className="mt-2.5 pt-2.5 border-t border-white/20 text-[11px] text-white/90 font-medium">
                          ማለፊያ መስፈርት፡ {m.gate}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
