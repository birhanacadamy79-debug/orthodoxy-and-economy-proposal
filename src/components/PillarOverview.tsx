import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, UserCheck } from 'lucide-react';
import { pillarsOverview } from '../data/proposalData';
import { pillarThemes } from '../theme/colors';

interface PillarOverviewProps {
  onNavigate: (chapterId: string) => void;
}

export function PillarOverview({ onNavigate }: PillarOverviewProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = pillarsOverview[selectedIndex];
  const activeTheme = pillarThemes[active.number];

  return (
    <section
      id="pillars"
      className="scroll-mt-20 border-b border-[#DFD8CA] bg-gradient-to-b from-[#FAF8F4] via-[#F4F1EC] to-[#FAF8F4]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-semibold text-[#0F6B5B] mb-2">
            የአሠራር አምስቱ ምሰሶዎች · Five Co-Led Strategic Pillars
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
            በአምስት ምሰሶዎች የቆመ አንድ የተቀናጀ ሥነ-ምኅዳር
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#465365] leading-relaxed">
            እያንዳንዱ ምሰሶ የራሱ የቀለም መለያ፣ የአሠራር መመሪያ (SOP) እና የሚለካ ግብ (KPI) አለው። ዝርዝሩን ለማየት ማንኛውንም ምሰሶ ይምረጡ።
          </p>
        </div>

        {/* 5 Distinctly Color-Coded Pillar Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-6">
          {pillarsOverview.map((pillar, idx) => {
            const theme = pillarThemes[pillar.number];
            const isActive = idx === selectedIndex;
            return (
              <motion.button
                key={pillar.id}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setSelectedIndex(idx)}
                style={{
                  background: isActive
                    ? `linear-gradient(135deg, ${theme.gradientFrom}, ${theme.gradientTo})`
                    : '#FFFFFF',
                  borderColor: isActive ? theme.solid : theme.border,
                  borderTopColor: theme.solid,
                }}
                className="relative text-left p-5 rounded-xl border border-t-[4px] transition-all cursor-pointer flex flex-col justify-between gap-4 shadow-xs hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span
                      className="font-mono-num font-bold"
                      style={{ color: isActive ? '#FFFFFF' : theme.solid }}
                    >
                      ምሰሶ {pillar.number}
                    </span>
                    <span
                      className="font-mono-num"
                      style={{ color: isActive ? 'rgba(255,255,255,0.82)' : '#667385' }}
                    >
                      {pillar.sopRange}
                    </span>
                  </div>
                  <h3
                    className="font-display text-[15px] font-bold leading-snug"
                    style={{ color: isActive ? '#FFFFFF' : '#0F2942' }}
                  >
                    {pillar.title}
                  </h3>
                </div>

                <div
                  className="pt-3 border-t flex items-center justify-between gap-2 text-xs font-semibold"
                  style={{
                    borderColor: isActive ? 'rgba(255,255,255,0.2)' : '#EFEAE0',
                    color: isActive ? '#FFFFFF' : theme.solid,
                  }}
                >
                  <span className="truncate">{pillar.leader}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Live Animated Color-Matched Spotlight Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            style={{
              backgroundColor: activeTheme.softBg,
              borderColor: activeTheme.border,
            }}
            className="border rounded-xl p-6 sm:p-8 shadow-xs"
          >
            <div className="grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#536073]">
                  <span className="font-mono-num font-bold" style={{ color: activeTheme.solid }}>
                    ምሰሶ {active.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942]">
                    <UserCheck className="w-3.5 h-3.5" style={{ color: activeTheme.solid }} />
                    መሪ፡ {active.leader}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{active.sopRange}</span>
                </div>
                <h3
                  className="font-display text-xl sm:text-2xl font-bold"
                  style={{ color: activeTheme.solid }}
                >
                  {active.title}
                </h3>
                <p className="text-sm sm:text-base text-[#1A2230] leading-relaxed max-w-3xl">
                  {active.roleSummary}
                </p>
              </div>

              <div
                className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4 lg:pl-6 lg:border-l"
                style={{ borderColor: activeTheme.border }}
              >
                <div className="lg:text-right">
                  <div className="text-xs text-[#536073]">ቁልፍ የ1 ዓመት ውጤት</div>
                  <div className="font-display text-base font-bold text-[#0F2942] mt-0.5">
                    {active.keyOutcome}
                  </div>
                </div>
                <button
                  onClick={() => onNavigate(active.targetChapterId)}
                  style={{
                    background: `linear-gradient(135deg, ${activeTheme.gradientFrom}, ${activeTheme.gradientTo})`,
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] rounded-lg hover:opacity-95 transition-opacity shadow-xs whitespace-nowrap cursor-pointer"
                >
                  <span>ሙሉ ዝርዝር ክፈት</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
