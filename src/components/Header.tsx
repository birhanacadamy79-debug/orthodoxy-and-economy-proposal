import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

interface HeaderProps {
  progress: number;
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenSearch: () => void;
}

const navLinks = [
  { label: 'መግቢያ', id: 'cover' },
  { label: 'ምሰሶዎች', id: 'pillars' },
  { label: 'ዕድገት', id: 'growth' },
  { label: 'ሰነዱ', id: 'part-1' },
  { label: 'ቻርተር', id: 'ch-20' },
];

export function Header({ progress, activeSection, onNavigate, onOpenSearch }: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-40 bg-[#FAF8F4]/90 backdrop-blur-xl border-b border-[#DFD8CA]/90 shadow-[0_1px_12px_rgba(15,41,66,0.04)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Wordmark with subtle geometric emblem */}
        <button
          onClick={() => onNavigate('cover')}
          className="group flex items-center gap-2.5 min-w-0 shrink cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2548A8]"
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#9E2A2B] via-[#2548A8] to-[#0F6B5B] flex items-center justify-center shadow-xs shrink-0 transition-transform duration-300 group-hover:scale-105"
          >
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 3v18M5 10h14" strokeLinecap="round" />
              <circle cx="12" cy="10" r="3.2" stroke="rgba(255,255,255,0.85)" strokeWidth="1.4" />
            </svg>
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block font-display text-sm sm:text-[15px] font-bold tracking-tight text-[#0F2942] group-hover:text-[#2548A8] transition-colors truncate">
              <span className="hidden sm:inline">የኦርቶዶክሳውያን የሥራና የንግድ ትስስር መድረክ</span>
              <span className="sm:hidden">የሥራና ንግድ ትስስር መድረክ</span>
            </span>
            <span className="hidden md:block text-[10.5px] font-mono-num tracking-[0.08em] text-[#0F6B5B] font-semibold">
              ORTHODOXY &amp; ECONOMY
            </span>
          </span>
        </button>

        {/* Single-line navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#465365] shrink-0">
          {navLinks.map((link) => {
            const isActive =
              (link.id === 'cover' && activeSection === 'cover') ||
              (link.id === 'pillars' && activeSection === 'pillars') ||
              (link.id === 'growth' && activeSection === 'growth') ||
              (link.id === 'ch-20' && activeSection === 'ch-20') ||
              (link.id === 'part-1' &&
                !['cover', 'pillars', 'growth', 'ch-20'].includes(activeSection));
            return (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:text-[#0F2942] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2548A8] ${
                  isActive ? 'text-[#0F2942] font-semibold' : ''
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-x-0 -bottom-[1px] h-[2.5px] rounded-full bg-gradient-to-r from-[#9E2A2B] via-[#0F6B5B] to-[#2548A8]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Single primary CTA */}
        <button
          onClick={onOpenSearch}
          className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-[#FFFFFF] bg-gradient-to-r from-[#0F2942] via-[#2548A8] to-[#0F6B5B] rounded-lg hover:brightness-110 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2548A8]"
        >
          <Search className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">ፈጣን ፍለጋ</span>
          <span className="sm:hidden">ፈልግ</span>
        </button>
      </div>

      {/* Multi-color spectrum reading progress rail */}
      <div className="h-[3px] w-full bg-[#EAE4D8] overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-[#9E2A2B] via-[#0F6B5B] via-50% via-[#2548A8] via-75% to-[#D97706] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </header>
  );
}
