import { Bookmark, Search, X } from 'lucide-react';
import { ProposalPart } from '../types/proposal';
import { chapterAccentMap, partThemes } from '../theme/colors';

interface TableOfContentsProps {
  parts: ProposalPart[];
  activeId: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  bookmarks: string[];
  showBookmarksOnly: boolean;
  onToggleBookmarksFilter: () => void;
  onNavigate: (id: string) => void;
  onCloseMobile?: () => void;
}

export function TableOfContents({
  parts,
  activeId,
  searchQuery,
  onSearchChange,
  bookmarks,
  showBookmarksOnly,
  onToggleBookmarksFilter,
  onNavigate,
  onCloseMobile,
}: TableOfContentsProps) {
  const q = searchQuery.trim().toLowerCase();

  const filteredParts = parts
    .map((part) => {
      const chapters = part.chapters.filter((ch) => {
        if (showBookmarksOnly && !bookmarks.includes(ch.id)) {
          return false;
        }
        if (!q) return true;
        const haystack = [
          ch.number,
          ch.title,
          ch.englishTitle ?? '',
          ch.summary,
          ch.pillarBadge ?? '',
          part.number,
          part.title,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
      return { ...part, chapters };
    })
    .filter((part) => part.chapters.length > 0);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#EAE4D8]">
        <div>
          <h2 className="font-display text-base font-bold text-[#0F2942]">ማውጫ</h2>
          <p className="text-xs text-[#667385] mt-0.5">ክፍል 1–6 · 20 ምዕራፍ</p>
        </div>
        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            aria-label="ማውጫውን ዝጋ"
            className="p-2 rounded-lg text-[#465365] hover:bg-[#F0F5FA] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Search & Bookmark Filter */}
      <div className="py-4 space-y-2.5 border-b border-[#EAE4D8]">
        <div className="relative">
          <Search className="w-4 h-4 text-[#2548A8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ምዕራፍ ወይም ርዕስ ፈልግ..."
            className="w-full pl-9 pr-8 py-2 text-sm bg-[#FAF8F4] border border-[#DFD8CA] rounded-lg text-[#1A2230] placeholder:text-[#7D8896] focus:outline-none focus:border-[#2548A8] focus:bg-[#FFFFFF]"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              aria-label="ፍለጋ አጽዳ"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#667385] hover:text-[#0F2942] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <button
          onClick={onToggleBookmarksFilter}
          className={`w-full inline-flex items-center justify-between px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
            showBookmarksOnly
              ? 'bg-[#0F6B5B] text-[#FFFFFF] border-[#0F6B5B]'
              : 'bg-[#EFFAF7] text-[#0B5447] border-[#B7E2D6] hover:bg-[#0F6B5B] hover:text-[#FFFFFF]'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <Bookmark className="w-3.5 h-3.5" />
            <span>የተመረጡ ምልክቶች ብቻ</span>
          </span>
          <span className="font-mono-num">{bookmarks.length}</span>
        </button>
      </div>

      {/* Color-Coded Chapters List */}
      <nav className="flex-1 overflow-y-auto thin-scroll py-4 space-y-5 pr-1" aria-label="የፕሮፖዛል ማውጫ">
        {filteredParts.length === 0 ? (
          <div className="py-8 text-center text-xs text-[#667385]">
            {showBookmarksOnly
              ? 'እስካሁን ምንም ምዕራፍ አልተመረጠም።'
              : 'ከፍለጋዎ ጋር የሚዛመድ ምዕራፍ አልተገኘም።'}
          </div>
        ) : (
          filteredParts.map((part) => {
            const pTheme = partThemes[part.id] ?? partThemes['part-1'];
            return (
              <div key={part.id}>
                <button
                  onClick={() => {
                    onNavigate(part.id);
                    onCloseMobile?.();
                  }}
                  style={{ color: pTheme.solid }}
                  className="w-full text-left px-2 py-1 text-xs font-bold hover:opacity-80 transition-opacity cursor-pointer flex items-center justify-between gap-2"
                >
                  <span>{part.number}</span>
                  <span className="font-mono-num font-normal text-[#667385]">
                    ገጽ {part.pages}
                  </span>
                </button>
                <ul className="mt-1 space-y-0.5">
                  {part.chapters.map((chapter) => {
                    const isActive = activeId === chapter.id;
                    const isSaved = bookmarks.includes(chapter.id);
                    const chTheme = chapterAccentMap[chapter.id] ?? pTheme;
                    return (
                      <li key={chapter.id}>
                        <button
                          onClick={() => {
                            onNavigate(chapter.id);
                            onCloseMobile?.();
                          }}
                          style={
                            isActive
                              ? {
                                  backgroundColor: chTheme.solid,
                                  color: '#FFFFFF',
                                }
                              : undefined
                          }
                          className={`w-full text-left px-2.5 py-2 rounded-md text-[13px] leading-snug transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                            isActive
                              ? 'font-medium shadow-xs'
                              : 'text-[#465365] hover:bg-[#F4F1EC] hover:text-[#0F2942]'
                          }`}
                        >
                          <span className="flex items-start gap-2 min-w-0">
                            <span
                              className="font-mono-num text-xs font-semibold shrink-0 mt-0.5"
                              style={{ color: isActive ? '#FFFFFF' : chTheme.solid }}
                            >
                              {chapter.number}.
                            </span>
                            <span className="break-words">{chapter.title}</span>
                          </span>
                          {isSaved && (
                            <Bookmark
                              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                isActive ? 'text-white fill-white' : ''
                              }`}
                              style={
                                !isActive
                                  ? { color: chTheme.solid, fill: chTheme.solid }
                                  : undefined
                              }
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })
        )}
      </nav>
    </div>
  );
}
