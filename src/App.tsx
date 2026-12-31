import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  BookOpen,
  Check,
  ExternalLink,
  Link2,
  Menu,
  Printer,
  Search,
} from 'lucide-react';
import { BlockRenderer } from './components/BlockRenderer';
import { GrowthChartsSection } from './components/GrowthChartsSection';
import { Header } from './components/Header';
import { HeroCover } from './components/HeroCover';
import { PillarOverview } from './components/PillarOverview';
import { QuickSearchModal } from './components/QuickSearchModal';
import { TableOfContents } from './components/TableOfContents';
import { allChapters, coverMetadata, proposalParts } from './data/proposalData';
import { chapterAccentMap, partThemes } from './theme/colors';

const CHECKLIST_STORAGE_KEY = 'oe_proposal_checklists_v1';
const BOOKMARKS_STORAGE_KEY = 'oe_proposal_bookmarks_v1';

export default function App() {
  const [selectedPartId, setSelectedPartId] = useState<string>('all');
  const [activeSection, setActiveSection] = useState<string>('cover');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showBackTop, setShowBackTop] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState<boolean>(false);
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);
  const [quickSearchOpen, setQuickSearchOpen] = useState<boolean>(false);
  const [largeText, setLargeText] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedItems));
    } catch {
      // Ignore storage errors
    }
  }, [checkedItems]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2400);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleBookmark = useCallback(
    (chapterId: string) => {
      setBookmarks((prev) => {
        const exists = prev.includes(chapterId);
        showToast(exists ? 'ምዕራፉ ከምልክቶች ተነስቷል' : 'ምዕራፉ በምልክት ተቀምጧል');
        return exists ? prev.filter((id) => id !== chapterId) : [...prev, chapterId];
      });
    },
    [showToast]
  );

  const copyChapterLink = useCallback(
    (chapterId: string) => {
      const url = `${window.location.origin}${window.location.pathname}#${chapterId}`;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url).catch(() => {});
      }
      showToast('የምዕራፉ ሊንክ ተቀድቷል!');
    },
    [showToast]
  );

  const toggleCheck = useCallback((key: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }, []);

  const visibleParts = useMemo(() => {
    if (selectedPartId === 'all') return proposalParts;
    return proposalParts.filter((p) => p.id === selectedPartId);
  }, [selectedPartId]);

  const handleNavigate = useCallback((targetId: string) => {
    const isPart = proposalParts.some((p) => p.id === targetId);
    const matchingChapter = allChapters.find((c) => c.id === targetId);
    if (isPart || matchingChapter) {
      setSelectedPartId('all');
    }

    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveSection(targetId);
        }
      }, 20);
    });
  }, []);

  useEffect(() => {
    const ids = [
      'cover',
      'pillars',
      'growth',
      ...proposalParts.flatMap((p) => [p.id, ...p.chapters.map((c) => c.id)]),
    ];

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      setShowBackTop(scrollTop > 520);

      let current = 'cover';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [selectedPartId]);

  useEffect(() => {
    if (!mobileTocOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileTocOpen]);

  const progressCircumference = 2 * Math.PI * 18;
  const strokeDashoffset =
    progressCircumference - (Math.min(100, Math.max(0, scrollProgress)) / 100) * progressCircumference;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1A2230]">
        <Header
          progress={scrollProgress}
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenSearch={() => setQuickSearchOpen(true)}
        />

        <main className="flex-1">
          <HeroCover
            onStartReading={() => handleNavigate('part-1')}
            onOpenSearch={() => setQuickSearchOpen(true)}
            onNavigate={handleNavigate}
          />

          <PillarOverview onNavigate={handleNavigate} />

          <GrowthChartsSection onNavigate={handleNavigate} />

          {/* Proposal Document Reader Area */}
          <div
            id="proposal-reader"
            className="max-w-[1440px] mx-auto px-5 sm:px-8 py-12 sm:py-16"
          >
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              {/* Desktop Sticky Table of Contents Sidebar */}
              <aside className="no-print hidden lg:block lg:col-span-3 sticky top-20 h-[calc(100vh-6rem)] bg-[#FFFFFF] border border-[#DFD8CA] rounded-xl p-4 shadow-xs">
                <TableOfContents
                  parts={proposalParts}
                  activeId={activeSection}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  bookmarks={bookmarks}
                  showBookmarksOnly={showBookmarksOnly}
                  onToggleBookmarksFilter={() => setShowBookmarksOnly((v) => !v)}
                  onNavigate={handleNavigate}
                />
              </aside>

              {/* Reading Canvas */}
              <div className="lg:col-span-9 min-w-0">
                {/* Color-Coded Part Filter Toolbar */}
                <div className="no-print mb-8 p-3 sm:p-4 bg-[#FFFFFF] border border-[#DFD8CA] rounded-xl shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 overflow-x-auto thin-scroll pb-0.5 sm:pb-0">
                    <button
                      onClick={() => setSelectedPartId('all')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedPartId === 'all'
                          ? 'bg-[#0F2942] text-[#FFFFFF]'
                          : 'text-[#465365] hover:bg-[#F0F5FA] hover:text-[#0F2942]'
                      }`}
                    >
                      ሁሉም ክፍሎች
                    </button>
                    {proposalParts.map((part) => {
                      const pTheme = partThemes[part.id] ?? partThemes['part-1'];
                      const active = selectedPartId === part.id;
                      return (
                        <button
                          key={part.id}
                          onClick={() => {
                            setSelectedPartId(part.id);
                            document
                              .getElementById('proposal-reader')
                              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }}
                          style={
                            active
                              ? {
                                  backgroundColor: pTheme.solid,
                                  color: '#FFFFFF',
                                }
                              : undefined
                          }
                          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'shadow-xs'
                              : 'text-[#465365] hover:bg-[#F4F1EC] hover:text-[#0F2942]'
                          }`}
                        >
                          {part.number}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setQuickSearchOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#2548A8] bg-[#F0F4FE] border border-[#C5D5FA] rounded-md hover:bg-[#2548A8] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap"
                      title="ፈጣን ፍለጋ (Ctrl+K)"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">ፈልግ</span>
                    </button>
                    <button
                      onClick={() => setMobileTocOpen(true)}
                      className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0F2942] bg-[#F0F5FA] border border-[#C6D6E8] rounded-md cursor-pointer whitespace-nowrap"
                    >
                      <Menu className="w-3.5 h-3.5" />
                      <span>ማውጫ</span>
                    </button>
                    <button
                      onClick={() => setLargeText((v) => !v)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                        largeText
                          ? 'bg-[#EFFAF7] text-[#0B5447] border-[#B7E2D6]'
                          : 'bg-[#FFFFFF] text-[#465365] border-[#DFD8CA] hover:text-[#0F2942]'
                      }`}
                      title="የጽሑፍ መጠን ቀይር"
                    >
                      {largeText ? 'መደበኛ' : 'ትልቅ ጽሑፍ'}
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#465365] bg-[#FFFFFF] border border-[#DFD8CA] rounded-md hover:text-[#0F2942] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">አትም</span>
                    </button>
                  </div>
                </div>

                {/* Parts & Chapters Content */}
                <div className={`space-y-16 ${largeText ? 'text-[108%]' : ''}`}>
                  {visibleParts.map((part) => {
                    const pTheme = partThemes[part.id] ?? partThemes['part-1'];
                    return (
                      <section
                        key={part.id}
                        id={part.id}
                        className="scroll-mt-24 space-y-12"
                      >
                        {/* Distinct Color-Coded Part Banner Header */}
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{ duration: 0.4 }}
                          style={{
                            background: `linear-gradient(135deg, ${pTheme.gradientFrom}, ${pTheme.gradientTo})`,
                          }}
                          className="p-6 sm:p-8 rounded-xl text-[#FFFFFF] shadow-sm"
                        >
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-white/85 mb-2">
                            <span className="font-mono-num font-bold text-white">
                              {part.number}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{part.subtitle}</span>
                            <span aria-hidden="true">·</span>
                            <span>ዋና ተጠቃሚ፡ {part.primaryAudience}</span>
                          </div>
                          <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                            {part.title}
                          </h2>
                        </motion.div>

                        {/* Chapters within this Part */}
                        {part.chapters.map((chapter) => {
                          const isBookmarked = bookmarks.includes(chapter.id);
                          const chTheme = chapterAccentMap[chapter.id] ?? pTheme;
                          const globalIdx = allChapters.findIndex((c) => c.id === chapter.id);
                          const prevChapter = globalIdx > 0 ? allChapters[globalIdx - 1] : null;
                          const nextChapter =
                            globalIdx < allChapters.length - 1 ? allChapters[globalIdx + 1] : null;

                          return (
                            <article
                              key={chapter.id}
                              id={chapter.id}
                              className="scroll-mt-24 pb-12 border-b border-[#DFD8CA] last:border-b-0"
                            >
                              <div className="flex items-start justify-between gap-4 mb-5">
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#536073] mb-1.5">
                                    <span
                                      className="font-mono-num font-bold"
                                      style={{ color: chTheme.solid }}
                                    >
                                      ምዕራፍ {chapter.number}
                                    </span>
                                    {chapter.pillarBadge && (
                                      <>
                                        <span aria-hidden="true">·</span>
                                        <span
                                          className="font-semibold"
                                          style={{ color: chTheme.solid }}
                                        >
                                          {chapter.pillarBadge}
                                        </span>
                                      </>
                                    )}
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono-num">ገጽ {chapter.pages}</span>
                                  </div>
                                  <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold text-[#0F2942] leading-tight">
                                    {chapter.title}
                                  </h2>
                                  {chapter.englishTitle && (
                                    <p className="text-xs sm:text-sm font-medium text-[#667385] mt-1">
                                      {chapter.englishTitle}
                                    </p>
                                  )}
                                </div>

                                <div className="no-print flex items-center gap-1.5 shrink-0">
                                  <button
                                    onClick={() => copyChapterLink(chapter.id)}
                                    aria-label="የምዕራፉን ሊንክ ቅዳ"
                                    title="የምዕራፉን ሊንክ ቅዳ"
                                    className="p-2 rounded-lg border bg-[#FFFFFF] text-[#536073] border-[#DFD8CA] hover:text-[#0F2942] hover:border-[#2548A8] transition-colors cursor-pointer"
                                  >
                                    <Link2 className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => toggleBookmark(chapter.id)}
                                    aria-label={
                                      isBookmarked ? 'ምልክቱን አንሳ' : 'ምዕራፉን ምልክት አድርግ'
                                    }
                                    title={isBookmarked ? 'ምልክቱን አንሳ' : 'ምዕራፉን ምልክት አድርግ'}
                                    style={
                                      isBookmarked
                                        ? {
                                            backgroundColor: chTheme.solid,
                                            borderColor: chTheme.solid,
                                            color: '#FFFFFF',
                                          }
                                        : undefined
                                    }
                                    className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                                      isBookmarked
                                        ? ''
                                        : 'bg-[#FFFFFF] text-[#536073] border-[#DFD8CA] hover:text-[#0F2942]'
                                    }`}
                                  >
                                    <Bookmark
                                      className={`w-4 h-4 ${isBookmarked ? 'fill-white' : ''}`}
                                    />
                                  </button>
                                </div>
                              </div>

                              <div className="space-y-1">
                                {chapter.blocks.map((block, idx) => (
                                  <BlockRenderer
                                    key={`${chapter.id}-b-${idx}`}
                                    block={block}
                                    checkedItems={checkedItems}
                                    onToggleCheck={toggleCheck}
                                    theme={chTheme}
                                  />
                                ))}
                              </div>

                              {/* Prev / Next Chapter Navigation */}
                              {(prevChapter || nextChapter) && (
                                <div className="no-print mt-10 pt-5 border-t border-[#EAE4D8] grid sm:grid-cols-2 gap-3">
                                  {prevChapter ? (
                                    <button
                                      onClick={() => handleNavigate(prevChapter.id)}
                                      className="group text-left p-3.5 rounded-lg border border-[#DFD8CA] bg-[#FFFFFF] hover:border-[#2548A8] transition-colors cursor-pointer"
                                    >
                                      <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#536073] mb-1">
                                        <ArrowLeft className="w-3.5 h-3.5 text-[#2548A8]" />
                                        <span>ቀዳሚ ምዕራፍ ({prevChapter.number})</span>
                                      </div>
                                      <div className="text-sm font-semibold text-[#0F2942] group-hover:text-[#2548A8] truncate">
                                        {prevChapter.title}
                                      </div>
                                    </button>
                                  ) : (
                                    <div />
                                  )}
                                  {nextChapter && (
                                    <button
                                      onClick={() => handleNavigate(nextChapter.id)}
                                      className="group text-left sm:text-right p-3.5 rounded-lg border border-[#DFD8CA] bg-[#FFFFFF] hover:border-[#0F6B5B] transition-colors cursor-pointer"
                                    >
                                      <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#536073] mb-1">
                                        <span>ቀጣይ ምዕራፍ ({nextChapter.number})</span>
                                        <ArrowRight className="w-3.5 h-3.5 text-[#0F6B5B]" />
                                      </div>
                                      <div className="text-sm font-semibold text-[#0F2942] group-hover:text-[#0F6B5B] truncate">
                                        {nextChapter.title}
                                      </div>
                                    </button>
                                  )}
                                </div>
                              )}
                            </article>
                          );
                        })}
                      </section>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Vibrant Institutional Footer (Zero PDF links) */}
        <footer className="no-print bg-gradient-to-r from-[#0F2942] via-[#173657] to-[#0F3D37] text-[#FAF8F4]">
          <div className="h-1 w-full bg-gradient-to-r from-[#9E2A2B] via-[#0F6B5B] via-50% via-[#2548A8] to-[#D97706]" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="font-display text-lg font-bold text-white">
                {coverMetadata.amharicTitle} · {coverMetadata.englishTitle}
              </div>
              <p className="text-xs text-white/80">{coverMetadata.motto}</p>
              <p className="text-xs text-white/75">
                ለወደፊት ወደ ዓለም አቀፍ የሚስፋፋ
              </p>
              <p className="text-xs text-white/70">
                አመራር፡ ፍቅር፣ ሄኖክ፣ እንዳዓለም፣ ኢየሩሳሌም፣ [የ5ኛው አባል ስም] · ታኅሣሥ 2019 ዓ.ም
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
              <button
                onClick={() => setQuickSearchOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FFFFFF] text-[#0F2942] rounded-lg hover:bg-[#F0F4FE] transition-colors cursor-pointer font-semibold"
              >
                <Search className="w-3.5 h-3.5" />
                <span>ፈጣን ፍለጋ</span>
              </button>
              <a
                href="https://ortodoxy-and-economy2.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-white border border-white/25 rounded-lg hover:bg-white/10 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>ዲጂታል መድረክ</span>
              </a>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-white/80 hover:text-white cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>ወደ ላይ</span>
              </button>
            </div>
          </div>

          <div className="border-t border-white/12 bg-black/15">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs text-white/75">
              <span>{coverMetadata.englishTitle}</span>
              <span className="font-semibold tracking-wide text-[#FDE68A]">
                Powered by Engineer Andualem
              </span>
            </div>
          </div>
        </footer>

        {/* Mobile Slide-Over TOC Drawer */}
        <AnimatePresence>
          {mobileTocOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 lg:hidden bg-[#0F2942]/60 backdrop-blur-xs flex"
              onClick={() => setMobileTocOpen(false)}
            >
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                className="w-[86vw] max-w-sm h-full bg-[#FAF8F4] border-r border-[#DFD8CA] p-5 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <TableOfContents
                  parts={proposalParts}
                  activeId={activeSection}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  bookmarks={bookmarks}
                  showBookmarksOnly={showBookmarksOnly}
                  onToggleBookmarksFilter={() => setShowBookmarksOnly((v) => !v)}
                  onNavigate={handleNavigate}
                  onCloseMobile={() => setMobileTocOpen(false)}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Desktop Circular Reading-Progress Back-to-Top Button */}
        <AnimatePresence>
          {showBackTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.18 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="ወደ ላይ ተመለስ"
              title="ወደ ላይ ተመለስ"
              className="no-print hidden lg:flex fixed bottom-6 right-6 z-30 w-12 h-12 rounded-full bg-[#FFFFFF] border border-[#DFD8CA] shadow-lg items-center justify-center cursor-pointer hover:bg-[#F0F4FE] transition-colors"
            >
              <svg className="absolute inset-0 w-12 h-12 -rotate-90" viewBox="0 0 44 44">
                <circle cx="22" cy="22" r="18" fill="none" stroke="#EAE4D8" strokeWidth="2.5" />
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  fill="none"
                  stroke="#0F6B5B"
                  strokeWidth="2.5"
                  strokeDasharray={progressCircumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                />
              </svg>
              <ArrowUp className="w-4 h-4 text-[#0F2942] relative z-10" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Compact Mobile TOC Button */}
        <button
          onClick={() => setMobileTocOpen(true)}
          aria-label="ማውጫ ክፈት"
          className="no-print lg:hidden fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#0F2942] to-[#2548A8] text-[#FFFFFF] text-xs font-semibold rounded-lg shadow-lg cursor-pointer"
        >
          <BookOpen className="w-4 h-4" />
          <span>ማውጫ</span>
        </button>

        {/* Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="no-print fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-4 py-2.5 bg-[#0F6B5B] text-[#FFFFFF] text-xs font-semibold rounded-lg shadow-xl"
            >
              <Check className="w-3.5 h-3.5 text-[#A7F3D0]" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <QuickSearchModal
          open={quickSearchOpen}
          onClose={() => setQuickSearchOpen(false)}
          onSelectTarget={handleNavigate}
        />
      </div>
    </MotionConfig>
  );
}
