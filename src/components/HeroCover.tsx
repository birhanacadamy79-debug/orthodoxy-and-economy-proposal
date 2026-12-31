import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, ExternalLink, Globe2, MapPin, Search } from 'lucide-react';
import { coverMetadata, documentArchitecture } from '../data/proposalData';
import { partThemes, tractionColors } from '../theme/colors';
import { AnimatedCounter } from './AnimatedCounter';

interface HeroCoverProps {
  onStartReading: () => void;
  onOpenSearch: () => void;
  onNavigate: (id: string) => void;
}

export function HeroCover({ onStartReading, onOpenSearch, onNavigate }: HeroCoverProps) {
  return (
    <section
      id="cover"
      className="scroll-mt-20 relative overflow-hidden border-b border-[#DFD8CA] bg-[linear-gradient(135deg,#EDF3FB_0%,#FAF8F4_42%,#F2FAF7_72%,#FEF6EA_100%)]"
    >
      {/* Subtle architectural Ethiopian geometric lattice */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.055]"
        aria-hidden="true"
      >
        <defs>
          <pattern id="ethio-lattice" width="76" height="76" patternUnits="userSpaceOnUse">
            <path
              d="M38 6 L44 32 L70 38 L44 44 L38 70 L32 44 L6 38 L32 32 Z"
              fill="none"
              stroke="#2548A8"
              strokeWidth="0.85"
            />
            <circle cx="38" cy="38" r="2.2" fill="#B45309" />
            <circle cx="0" cy="0" r="1.2" fill="#0F6B5B" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ethio-lattice)" />
      </svg>

      {/* Rich atmospheric jewel-tone light fields */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#2548A8]/[0.09] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 -right-28 w-[30rem] h-[30rem] rounded-full bg-[#0F6B5B]/[0.10] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-1/3 w-[24rem] h-[24rem] rounded-full bg-[#9E2A2B]/[0.07] blur-3xl"
      />

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        {/* Top editorial kicker */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 pb-7 border-b border-[#DFD8CA]/90 text-xs text-[#536073]"
        >
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-bold tracking-[0.06em] text-[#2548A8]">
              {coverMetadata.englishTitle}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#0F6B5B] font-semibold">ማስተር ፕሮፖዛል · አዘጋጅ፡ እንዳዓለም</span>
            <span aria-hidden="true">·</span>
            <span>ታኅሣሥ 2019 ዓ.ም (ዲሴምበር 2026)</span>
          </div>
          <div className="flex items-center gap-2 font-semibold text-[#9E2A2B]">
            <span>{coverMetadata.scopeLabel}</span>
          </div>
        </motion.div>

        {/* Cover split layout */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 pt-10 lg:pt-14 items-stretch">
          {/* Left: Primary Editorial Title, Vision Horizon & Motto */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between gap-8"
          >
            <div>
              <p className="font-mono-num text-xs sm:text-[13px] font-semibold tracking-[0.06em] uppercase text-[#0F6B5B] mb-3.5">
                {coverMetadata.englishSubtitle}
              </p>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.2] tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#0F2942] via-[#2548A8] to-[#0F6B5B]">
                {coverMetadata.amharicTitle}
              </h1>

              <p className="mt-4 text-base sm:text-lg font-medium text-[#1A2230] leading-relaxed max-w-2xl">
                {coverMetadata.subtitle}
              </p>

              {/* National -> Future Global Horizon Strip */}
              <div className="mt-6 grid sm:grid-cols-[1fr_auto_1fr] items-stretch gap-3 max-w-2xl">
                <div className="p-4 rounded-xl bg-[#FFFFFF]/90 border border-[#B7E2D6] border-t-[3px] border-t-[#0F6B5B] shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F6B5B] mb-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>በአሁኑ ጊዜ · ምዕራፍ 1</span>
                  </div>
                  <div className="text-sm font-bold text-[#0F2942]">የመጀመሪያ ምዕራፍ (ኢትዮጵያ)</div>
                  <div className="text-xs text-[#536073] mt-0.5">
                    አዲስ አበባና የክልል ከተሞች
                  </div>
                </div>

                <div className="hidden sm:flex items-center justify-center text-[#B45309]">
                  <ArrowRight className="w-5 h-5" />
                </div>

                <div className="p-4 rounded-xl bg-[#FFFFFF]/80 border border-[#C5D5FA] border-t-[3px] border-t-[#2548A8] shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#2548A8] mb-1">
                    <Globe2 className="w-3.5 h-3.5 shrink-0" />
                    <span>ለወደፊት · ቀጣይ ራዕይ</span>
                  </div>
                  <div className="text-sm font-bold text-[#0F2942]">ዓለም አቀፍ መስፋፋት</div>
                  <div className="text-xs text-[#536073] mt-0.5">
                    ዲያስፖራና ዓለም አቀፍ ገበያዎች
                  </div>
                </div>
              </div>

              {/* Motto display banner */}
              <div className="mt-6 py-5 px-6 rounded-xl bg-gradient-to-r from-[#9E2A2B] via-[#6B2D6C] to-[#0F2942] text-[#FFFFFF] shadow-md relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full bg-white/[0.08]"
                />
                <p className="relative font-display text-lg sm:text-[1.28rem] font-semibold leading-relaxed">
                  {coverMetadata.motto}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onStartReading}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#FFFFFF] bg-gradient-to-r from-[#0F6B5B] to-[#2548A8] rounded-xl hover:brightness-110 transition-all shadow-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2548A8]"
              >
                <span>ንባብ ጀምር</span>
                <ArrowDown className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('pillars')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#9E2A2B] bg-[#FDF2F2] border border-[#F0C7C7] rounded-xl hover:bg-[#9E2A2B] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
              >
                <span>5ቱን ምሰሶዎች እይ</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenSearch}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#0F2942] bg-[#FFFFFF] border border-[#C6D6E8] rounded-xl hover:border-[#2548A8] hover:shadow-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#2548A8]" />
                <span>ፈጣን ፍለጋ</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right: Multi-color Top-Bordered Document Metadata Dossier */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#FFFFFF]/95 backdrop-blur-xs border border-[#DFD8CA] rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_12px_40px_rgba(15,41,66,0.07)]"
          >
            <div className="h-2 w-full bg-gradient-to-r from-[#9E2A2B] via-[#0F6B5B] via-50% via-[#2548A8] to-[#D97706]" />
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#EAE4D8]">
                  <h2 className="font-display text-base font-bold text-[#0F2942]">የሰነድ መረጃ</h2>
                  <span className="text-xs font-mono-num font-bold text-[#2548A8]">
                    ክፍል 1 – 6
                  </span>
                </div>
                <dl className="divide-y divide-[#F0EBE1]">
                  {coverMetadata.details.map((row) => (
                    <div
                      key={row.label}
                      className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 text-sm"
                    >
                      <dt className="sm:col-span-4 font-semibold text-[#0F2942]">{row.label}</dt>
                      <dd className="sm:col-span-8 text-[#465365] break-words">
                        {row.isLink ? (
                          <a
                            href={row.value}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-[#2548A8] underline decoration-[#B7E2D6] underline-offset-4 hover:text-[#0F6B5B] transition-colors"
                          >
                            <span className="break-all font-mono-num text-xs sm:text-[13px]">
                              {row.value}
                            </span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          </a>
                        ) : (
                          row.value
                        )}
                      </dd>
                    </div>
                  ))}
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 text-sm">
                    <dt className="sm:col-span-4 font-semibold text-[#0F2942]">የወደፊት ራዕይ</dt>
                    <dd className="sm:col-span-8 font-medium text-[#0F6B5B]">
                      ወደ ዓለም አቀፍ የሚስፋፋ
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EAE4D8] text-xs text-[#536073] leading-relaxed">
                ሙሉው ስትራቴጂካዊ ማስተር ፕሮፖዛል በበይነተገናኝ ማውጫ፣ ፍለጋ፣ ግራፍ፣ ቼክሊስት እና KPI ቅጽ ተዘጋጅቷል።
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column Jewel-Accented KPI / Traction Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 lg:grid-cols-4 bg-gradient-to-r from-[#0F2942] via-[#133254] to-[#0F3D37] text-[#FAF8F4] rounded-2xl mt-12 divide-y lg:divide-y-0 divide-x-0 lg:divide-x divide-white/10 overflow-hidden shadow-lg"
        >
          {coverMetadata.traction.map((item, idx) => {
            const accent = tractionColors[idx] ?? tractionColors[0];
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate('growth')}
                style={{ borderTopColor: accent.border }}
                className={`group text-left p-5 sm:p-6 border-t-[4px] hover:bg-white/[0.07] transition-all cursor-pointer ${
                  idx % 2 === 1 ? 'border-l border-white/10 lg:border-l-0' : ''
                }`}
              >
                <div className="flex items-center justify-between text-xs text-white/80">
                  <span>{item.label}</span>
                  <ArrowUpRight
                    className="w-4 h-4 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    style={{ color: accent.text }}
                  />
                </div>
                <div className="text-2xl sm:text-3xl font-semibold text-white mt-2">
                  <AnimatedCounter target={item.numericValue} suffix={item.suffix} />
                </div>
                <div className="text-xs font-medium mt-1" style={{ color: accent.text }}>
                  {item.sub}
                </div>
              </button>
            );
          })}
        </motion.div>

        {/* Color-Coded Document Architecture Cards */}
        <div className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h2 className="font-display text-xl font-bold text-[#0F2942]">የሰነዱ አወቃቀር</h2>
            <span className="text-xs text-[#536073]">ማንኛውንም ክፍል ጠቅ በማድረግ በቀጥታ ይክፈቱ</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {documentArchitecture.map((row, idx) => {
              const theme = partThemes[row.targetId] ?? partThemes['part-1'];
              return (
                <motion.button
                  key={row.part}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                  onClick={() => onNavigate(row.targetId)}
                  style={{ borderColor: theme.border, borderTopColor: theme.solid }}
                  className="group text-left p-5 bg-[#FFFFFF]/95 border border-t-[4px] rounded-xl hover:shadow-[0_12px_28px_rgba(15,41,66,0.08)] transition-all cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2.5">
                      <span className="font-mono-num font-bold" style={{ color: theme.solid }}>
                        {row.part}
                      </span>
                      <span className="text-[#536073]">{row.audience}</span>
                    </div>
                    <p className="text-sm font-medium text-[#1A2230] leading-relaxed">
                      {row.content}
                    </p>
                  </div>
                  <div
                    className="flex items-center justify-between text-xs font-semibold pt-2.5 border-t border-[#F0EBE1]"
                    style={{ color: theme.solid }}
                  >
                    <span>ወደ ክፍሉ ሂድ</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
