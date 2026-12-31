import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { allChapters, pillarsOverview } from '../data/proposalData';
import { chapterAccentMap, partThemes, pillarThemes } from '../theme/colors';

interface QuickSearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectTarget: (targetId: string) => void;
}

export function QuickSearchModal({ open, onClose, onSelectTarget }: QuickSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allChapters.slice(0, 8);
    }
    return allChapters.filter((ch) => {
      const text = [
        ch.number,
        ch.title,
        ch.englishTitle ?? '',
        ch.summary,
        ch.pillarBadge ?? '',
        ch.partNumber,
        ch.partTitle,
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });
  }, [query]);

  const matchingPillars = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pillarsOverview;
    return pillarsOverview.filter((p) =>
      `${p.title} ${p.leader} ${p.roleSummary} ${p.sopRange}`.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#142B4B]/65 backdrop-blur-xs flex items-start justify-center pt-[10vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="ፈጣን ፍለጋ"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#FBF8F1] border border-[#CBBFA3] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[75vh]"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 bg-[#FFFFFF] border-b border-[#E2D8C3]">
              <Search className="w-5 h-5 text-[#2548A8] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ምዕራፍ፣ SOP፣ መሪ (ፍቅር፣ ሄኖክ፣ እንዳዓለም፣ ኢየሩሳሌም) ወይም ርዕስ ፈልግ..."
                className="flex-1 text-sm sm:text-[15px] bg-transparent text-[#1A2230] placeholder:text-[#7D8896] focus:outline-none"
              />
              <button
                onClick={onClose}
                aria-label="ፍለጋውን ዝጋ"
                className="p-1.5 rounded-md text-[#667385] hover:bg-[#F4EFE3] hover:text-[#0F2942] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto thin-scroll p-3 space-y-4">
              {matchingPillars.length > 0 && (
                <div>
                  <div className="px-2.5 pb-1.5 text-[11px] font-semibold text-[#0F2942]">
                    የአመራር ምሰሶዎች
                  </div>
                  <div className="grid sm:grid-cols-2 gap-1.5">
                    {matchingPillars.map((p) => {
                      const theme = pillarThemes[p.number] ?? pillarThemes[1];
                      return (
                        <button
                          key={p.id}
                          onClick={() => {
                            onSelectTarget(p.targetChapterId);
                            onClose();
                          }}
                          className="text-left px-3 py-2.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-2 hover:shadow-xs"
                          style={{
                            backgroundColor: theme.softBg,
                            borderColor: theme.border,
                            borderTopWidth: '3px',
                            borderTopColor: theme.solid,
                          }}
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold truncate" style={{ color: theme.text }}>
                              ምሰሶ {p.number} · {p.leader}
                            </div>
                            <div className="text-[11px] text-[#465365] truncate">{p.title}</div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" style={{ color: theme.solid }} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <div className="px-2.5 pb-1.5 text-[11px] font-semibold text-[#0F2942]">
                  ምዕራፎች ({results.length})
                </div>
                {results.length === 0 ? (
                  <div className="py-10 text-center text-sm text-[#667385]">
                    ምንም የሚዛመድ ውጤት አልተገኘም። ሌላ ቃል ይሞክሩ።
                  </div>
                ) : (
                  <ul className="space-y-1">
                    {results.map((ch) => {
                      const theme = chapterAccentMap[ch.id] ?? partThemes['part-1'];
                      return (
                        <li key={ch.id}>
                          <button
                            onClick={() => {
                              onSelectTarget(ch.id);
                              onClose();
                            }}
                            className="w-full text-left px-3 py-2.5 rounded-lg border border-transparent hover:border-[#D6CBB3] hover:bg-[#FFFFFF] transition-all cursor-pointer flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0 flex items-start gap-2.5">
                              <span
                                className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                                style={{ backgroundColor: theme.solid }}
                                aria-hidden="true"
                              />
                              <div className="min-w-0">
                                <div
                                  className="flex items-center gap-2 text-xs font-mono-num font-semibold"
                                  style={{ color: theme.text }}
                                >
                                  <span>{ch.partNumber}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>ምዕራፍ {ch.number}</span>
                                </div>
                                <div className="text-sm font-semibold text-[#0F2942] truncate">
                                  {ch.title}
                                </div>
                                <div className="text-xs text-[#667385] truncate">
                                  {ch.summary}
                                </div>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 shrink-0" style={{ color: theme.solid }} />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>

            <div className="px-4 py-2 bg-[#F4EFE3] border-t border-[#E2D8C3] flex items-center justify-between text-[11px] text-[#667385]">
              <span>በቁልፍ ሰሌዳ፡ Ctrl + K (⌘ + K)</span>
              <span>ESC ለመዝጋት</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
