import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Check, ExternalLink } from 'lucide-react';
import { ProposalBlock } from '../types/proposal';
import { AccentTheme, partThemes } from '../theme/colors';
import { WeeklyKpiForm } from './WeeklyKpiForm';

interface BlockRendererProps {
  block: ProposalBlock;
  checkedItems: Record<string, boolean>;
  onToggleCheck: (key: string) => void;
  theme?: AccentTheme;
}

const revealProps = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 'some' as const },
  transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] as const },
};

function InteractiveRaci({
  legend,
  headers,
  rows,
  theme,
}: {
  legend: string;
  headers: string[];
  rows: { task: string; values: string[] }[];
  theme: AccentTheme;
}) {
  const [activeCol, setActiveCol] = useState<number | null>(null);
  const [activeRow, setActiveRow] = useState<number | null>(null);

  const cellStyle = (val: string, highlighted: boolean) => {
    if (highlighted) {
      return { backgroundColor: '#FEF3C7', color: '#78350F', fontWeight: 700 };
    }
    if (val.includes('A')) {
      return { backgroundColor: theme.solid, color: '#FFFFFF', fontWeight: 600 };
    }
    if (val === 'R') {
      return { backgroundColor: theme.softBg, color: theme.text, fontWeight: 600 };
    }
    if (val === 'C') {
      return { backgroundColor: '#FAF8F4', color: '#465365' };
    }
    return { backgroundColor: '#FFFFFF', color: '#667385' };
  };

  return (
    <motion.div {...revealProps} className="my-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="text-xs font-medium text-[#536073]">{legend}</div>
        {(activeCol !== null || activeRow !== null) && (
          <button
            onClick={() => {
              setActiveCol(null);
              setActiveRow(null);
            }}
            className="text-xs font-semibold hover:underline cursor-pointer"
            style={{ color: theme.solid }}
          >
            ምርጫውን አጽዳ
          </button>
        )}
      </div>
      <div
        className="overflow-x-auto border rounded-xl bg-[#FFFFFF] shadow-xs"
        style={{ borderColor: theme.border }}
      >
        <table className="w-full text-sm text-left min-w-[560px]">
          <thead>
            <tr
              className="text-white text-xs font-semibold"
              style={{
                backgroundImage: `linear-gradient(90deg, ${theme.gradientFrom}, ${theme.gradientTo})`,
              }}
            >
              {headers.map((h, i) => (
                <th
                  key={h}
                  onClick={() => i > 0 && setActiveCol(activeCol === i - 1 ? null : i - 1)}
                  className={`py-3 px-3 transition-colors ${
                    i > 0 ? 'text-center w-24 cursor-pointer hover:bg-white/15' : ''
                  } ${i > 0 && activeCol === i - 1 ? 'bg-[#D97706] text-white' : ''}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFEAE0]">
            {rows.map((row, rIdx) => {
              const rowSelected = activeRow === rIdx;
              return (
                <tr
                  key={row.task}
                  onClick={() => setActiveRow(rowSelected ? null : rIdx)}
                  className="cursor-pointer transition-colors hover:bg-[#FAF8F4]"
                  style={rowSelected ? { backgroundColor: theme.softBg } : undefined}
                >
                  <td className="py-2.5 px-3 font-semibold text-[#0F2942]">{row.task}</td>
                  {row.values.map((v, cIdx) => {
                    const isHit = activeCol === cIdx || rowSelected;
                    return (
                      <td
                        key={cIdx}
                        style={cellStyle(v, isHit)}
                        className="py-2.5 px-2 text-center font-mono-num text-xs border-l border-[#EFEAE0] transition-colors"
                      >
                        {v}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[11px] text-[#667385]">
        ማንኛውንም የመሪ ስም ወይም ተግባር ጠቅ በማድረግ ኃላፊነቱን ያድምቁ።
      </p>
    </motion.div>
  );
}

function InteractiveRiskMatrix({
  title,
  note,
  rows,
  theme,
}: {
  title?: string;
  note?: string;
  rows: {
    risk: string;
    likelihood: number;
    impact: number;
    score: number;
    level: 'high' | 'medium' | 'low';
    mitigation: string;
    owner: string;
  }[];
  theme: AccentTheme;
}) {
  const [filter, setFilter] = useState<'all' | 'high' | 'medium'>('all');
  const visible = filter === 'all' ? rows : rows.filter((r) => r.level === filter);

  const badgeText = {
    high: { text: 'ከፍተኛ', cls: 'bg-[#9E2A2B] text-white' },
    medium: { text: 'መካከለኛ', cls: 'bg-[#B45309] text-white' },
    low: { text: 'ዝቅተኛ', cls: 'bg-[#0F6B5B] text-white' },
  };

  return (
    <motion.div {...revealProps} className="my-6">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-3">
        <div>
          {title && (
            <h4 className="font-display text-sm sm:text-base font-bold text-[#0F2942] mb-1">
              {title}
            </h4>
          )}
          {note && <p className="text-xs text-[#667385]">{note}</p>}
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#F4F1EC] border border-[#DFD8CA] rounded-lg">
          {[
            { id: 'all' as const, label: `ሁሉም (${rows.length})`, color: theme.solid },
            {
              id: 'high' as const,
              label: `ከፍተኛ (${rows.filter((r) => r.level === 'high').length})`,
              color: '#9E2A2B',
            },
            {
              id: 'medium' as const,
              label: `መካከለኛ (${rows.filter((r) => r.level === 'medium').length})`,
              color: '#B45309',
            },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              style={
                filter === btn.id
                  ? { backgroundColor: btn.color, color: '#FFFFFF' }
                  : undefined
              }
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filter === btn.id ? 'shadow-xs' : 'text-[#465365] hover:text-[#0F2942]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="overflow-x-auto border rounded-xl bg-[#FFFFFF] shadow-xs"
        style={{ borderColor: theme.border }}
      >
        <table className="w-full text-left text-[13px] min-w-[680px]">
          <thead>
            <tr
              className="text-white text-xs font-semibold"
              style={{
                backgroundImage: `linear-gradient(90deg, ${theme.gradientFrom}, ${theme.gradientTo})`,
              }}
            >
              <th className="py-3 px-3">ስጋት</th>
              <th className="py-3 px-2 text-center w-12">ዕ</th>
              <th className="py-3 px-2 text-center w-12">ተ</th>
              <th className="py-3 px-2 text-center w-16">ነጥብ</th>
              <th className="py-3 px-2 text-center w-24">ደረጃ</th>
              <th className="py-3 px-3">መከላከያ</th>
              <th className="py-3 px-3 w-24">ባለቤት</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFEAE0]">
            {visible.map((r) => (
              <tr key={r.risk} className="hover:bg-[#FAF8F4] transition-colors">
                <td className="py-2.5 px-3 font-semibold text-[#0F2942]">{r.risk}</td>
                <td className="py-2.5 px-2 text-center font-mono-num">{r.likelihood}</td>
                <td className="py-2.5 px-2 text-center font-mono-num">{r.impact}</td>
                <td className="py-2.5 px-2 text-center font-mono-num font-bold text-[#0F2942]">
                  {r.score}
                </td>
                <td className="py-2.5 px-2 text-center">
                  <span
                    className={`inline-block px-2 py-0.5 text-[11px] font-medium rounded ${badgeText[r.level].cls}`}
                  >
                    {badgeText[r.level].text}
                  </span>
                </td>
                <td className="py-2.5 px-3 text-[#1A2230]">{r.mitigation}</td>
                <td className="py-2.5 px-3 text-[#465365] whitespace-nowrap">{r.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export function BlockRenderer({
  block,
  checkedItems,
  onToggleCheck,
  theme = partThemes['part-1'],
}: BlockRendererProps) {
  switch (block.type) {
    case 'heading':
      if (block.level === 3) {
        return (
          <h3
            className="font-display text-lg sm:text-xl font-bold mt-9 mb-3 pb-2 border-b"
            style={{ color: theme.solid, borderColor: theme.border }}
          >
            {block.text}
          </h3>
        );
      }
      return (
        <h4 className="font-display text-base font-bold text-[#0F2942] mt-6 mb-2">
          {block.text}
        </h4>
      );

    case 'paragraph':
      return (
        <p
          className={`text-[15px] sm:text-base leading-[1.85] text-[#1A2230] my-4 max-w-[74ch] ${
            block.dropCap ? 'reading-dropcap' : ''
          } ${block.muted ? 'text-[#536073] text-sm' : ''}`}
        >
          {block.text}
        </p>
      );

    case 'quote':
      return (
        <motion.blockquote
          {...revealProps}
          style={{ backgroundColor: theme.softBg, borderColor: theme.border }}
          className="my-7 py-6 px-5 sm:px-8 border-y rounded-xl text-center shadow-xs"
        >
          <p
            className="font-display text-lg sm:text-xl font-medium leading-[1.75] max-w-2xl mx-auto"
            style={{ color: theme.text }}
          >
            {block.text}
          </p>
          {block.attribution && (
            <footer className="mt-3 text-xs text-[#667385]">{block.attribution}</footer>
          )}
        </motion.blockquote>
      );

    case 'callout': {
      const variant = block.variant ?? 'sand';
      const isDark = variant === 'navy';

      const containerStyle = isDark
        ? {
            backgroundImage: `linear-gradient(135deg, ${theme.gradientFrom}, ${theme.gradientTo})`,
            borderColor: theme.solid,
          }
        : variant === 'gold'
        ? {
            backgroundColor: '#FEF7EB',
            borderColor: '#F3D4A3',
            borderTopWidth: '3px',
            borderTopColor: '#B45309',
          }
        : {
            backgroundColor: theme.softBg,
            borderColor: theme.border,
          };

      return (
        <motion.div
          {...revealProps}
          style={containerStyle}
          className={`my-6 p-5 sm:p-6 rounded-xl border ${
            isDark ? 'text-white shadow-md' : 'text-[#1A2230]'
          }`}
        >
          {block.title && (
            <div
              className="font-display text-sm sm:text-base font-bold mb-2.5"
              style={{
                color: isDark ? '#FFFFFF' : variant === 'gold' ? '#92400E' : theme.text,
              }}
            >
              {block.title}
            </div>
          )}
          {block.text && (
            <p
              className={`text-sm sm:text-[15px] leading-[1.8] ${
                isDark ? 'text-white/95' : 'text-[#1A2230]'
              }`}
            >
              {block.text}
            </p>
          )}
          {block.items && block.items.length > 0 && (
            <ul className="mt-3 space-y-2 text-sm leading-[1.75]">
              {block.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{
                      backgroundColor: isDark
                        ? '#FDE68A'
                        : variant === 'gold'
                        ? '#B45309'
                        : theme.solid,
                    }}
                    aria-hidden="true"
                  />
                  <span className={isDark ? 'text-white/95' : ''}>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      );
    }

    case 'stats': {
      const palette = ['#9E2A2B', '#0F6B5B', '#2548A8', '#B45309'];
      return (
        <motion.div
          {...revealProps}
          className="my-6 grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          {block.items.map((item, idx) => {
            const accent = palette[idx % palette.length];
            return (
              <div
                key={item.label}
                style={{ borderTopColor: accent }}
                className="p-4 sm:p-5 bg-[#FFFFFF] border border-[#DFD8CA] border-t-[3px] rounded-xl shadow-xs hover:shadow-sm transition-shadow"
              >
                <div className="text-xs text-[#667385]">{item.label}</div>
                <div
                  className="font-mono-num text-xl sm:text-2xl font-bold mt-1"
                  style={{ color: accent }}
                >
                  {item.value}
                </div>
                {item.note && (
                  <div className="text-xs text-[#536073] mt-1 font-medium">{item.note}</div>
                )}
              </div>
            );
          })}
        </motion.div>
      );
    }

    case 'table':
      return (
        <motion.div {...revealProps} className="my-6">
          {block.title && (
            <h4 className="font-display text-sm sm:text-base font-bold text-[#0F2942] mb-2.5">
              {block.title}
            </h4>
          )}
          <div
            className="overflow-x-auto bg-[#FFFFFF] border rounded-xl shadow-xs thin-scroll"
            style={{ borderColor: theme.border }}
          >
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr
                  className="text-white text-xs font-semibold"
                  style={{
                    backgroundImage: `linear-gradient(90deg, ${theme.gradientFrom}, ${theme.gradientTo})`,
                  }}
                >
                  {block.headers.map((header, idx) => (
                    <th key={idx} className="py-3 px-4 align-bottom">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEAE0] text-[13.5px] leading-relaxed">
                {block.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={`transition-colors hover:bg-[#FAF8F4] ${
                      rIdx % 2 === 1 ? 'bg-[#FAF8F4]/55' : 'bg-[#FFFFFF]'
                    }`}
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-3 px-4 align-top ${
                          cIdx === 0 ? 'font-semibold text-[#0F2942]' : 'text-[#1A2230]'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <p className="mt-2.5 text-xs text-[#536073] leading-relaxed">{block.caption}</p>
          )}
        </motion.div>
      );

    case 'list':
      return (
        <div className="my-5">
          {block.title && (
            <h4 className="font-display text-sm sm:text-base font-bold text-[#0F2942] mb-2.5">
              {block.title}
            </h4>
          )}
          {block.ordered ? (
            <ol className="space-y-2.5 text-[15px] leading-[1.75] text-[#1A2230] max-w-[74ch]">
              {block.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    className="font-mono-num text-xs font-bold mt-1.5 shrink-0 w-5"
                    style={{ color: theme.solid }}
                  >
                    {idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          ) : (
            <ul className="space-y-2 text-[15px] leading-[1.75] text-[#1A2230] max-w-[74ch]">
              {block.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="mt-2.5 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: theme.solid }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      );

    case 'checklist': {
      const doneCount = block.items.filter((_, idx) => checkedItems[`${block.id}-${idx}`]).length;
      const pct = Math.round((doneCount / Math.max(block.items.length, 1)) * 100);
      return (
        <motion.div
          {...revealProps}
          className="my-6 bg-[#FFFFFF] border rounded-xl overflow-hidden shadow-xs"
          style={{ borderColor: theme.border }}
        >
          <div
            className="px-5 py-3.5 border-b"
            style={{ backgroundColor: theme.softBg, borderColor: theme.border }}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                {block.title && (
                  <h4
                    className="font-display text-sm sm:text-base font-bold"
                    style={{ color: theme.text }}
                  >
                    {block.title}
                  </h4>
                )}
                {block.subtitle && (
                  <p className="text-xs text-[#667385] mt-0.5">{block.subtitle}</p>
                )}
              </div>
              <span
                className="font-mono-num text-xs font-bold whitespace-nowrap shrink-0"
                style={{ color: theme.solid }}
              >
                {doneCount} / {block.items.length} ({pct}%)
              </span>
            </div>
            <div className="mt-2.5 h-1.5 bg-white/80 border border-black/5 rounded-full overflow-hidden">
              <div
                className="h-full transition-[width] duration-300 ease-out rounded-full"
                style={{
                  width: `${pct}%`,
                  backgroundImage: `linear-gradient(90deg, ${theme.gradientFrom}, ${theme.gradientTo})`,
                }}
              />
            </div>
          </div>
          <ul className="divide-y divide-[#EFEAE0]">
            {block.items.map((item, idx) => {
              const key = `${block.id}-${idx}`;
              const checked = Boolean(checkedItems[key]);
              return (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => onToggleCheck(key)}
                    className="w-full text-left px-5 py-3 flex items-start gap-3 hover:bg-[#FAF8F4] transition-colors cursor-pointer"
                  >
                    <span
                      style={
                        checked
                          ? { backgroundColor: theme.solid, borderColor: theme.solid }
                          : undefined
                      }
                      className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-all ${
                        checked ? 'text-white scale-105' : 'bg-[#FFFFFF] border-[#CBBFA3]'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <span
                      className={`text-sm leading-relaxed transition-colors ${
                        checked ? 'line-through text-[#667385]' : 'text-[#1A2230]'
                      }`}
                    >
                      {item}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {block.footnote && (
            <div className="px-5 py-3 bg-[#FAF8F4] border-t border-[#EFEAE0] text-xs text-[#536073] leading-relaxed">
              {block.footnote}
            </div>
          )}
        </motion.div>
      );
    }

    case 'flow':
      return (
        <motion.div
          {...revealProps}
          style={{ backgroundColor: theme.softBg, borderColor: theme.border }}
          className="my-6 p-5 sm:p-6 border rounded-xl"
        >
          {block.title && (
            <div
              className="font-display text-sm font-bold mb-4"
              style={{ color: theme.text }}
            >
              {block.title}
            </div>
          )}
          {block.vertical ? (
            <div className="flex flex-col items-stretch max-w-2xl mx-auto gap-1.5">
              {block.steps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <motion.div
                    whileHover={{ scale: 1.015 }}
                    style={{ borderColor: theme.border }}
                    className="w-full px-4 py-3 text-center text-sm font-semibold bg-[#FFFFFF] border rounded-lg text-[#0F2942] shadow-xs"
                  >
                    {step}
                  </motion.div>
                  {idx < block.steps.length - 1 && (
                    <ArrowDown
                      className="w-4 h-4 my-1"
                      style={{ color: theme.solid }}
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              {block.steps.map((step, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <motion.span
                    whileHover={{ y: -2 }}
                    style={{ borderColor: theme.border }}
                    className="px-3.5 py-2 text-xs sm:text-sm font-semibold bg-[#FFFFFF] border rounded-lg text-[#0F2942] shadow-xs"
                  >
                    {step}
                  </motion.span>
                  {idx < block.steps.length - 1 && (
                    <ArrowRight
                      className="w-4 h-4 shrink-0"
                      style={{ color: theme.solid }}
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          )}
          {block.caption && (
            <p className="mt-3 text-xs text-[#536073] leading-relaxed">{block.caption}</p>
          )}
        </motion.div>
      );

    case 'swot':
      return (
        <motion.div
          {...revealProps}
          className="my-6 grid sm:grid-cols-2 border border-[#DFD8CA] rounded-xl overflow-hidden bg-[#FFFFFF] shadow-xs"
        >
          {[
            { title: 'ጥንካሬ (Strengths)', items: block.strengths, bg: 'bg-[#EFFAF7]', accent: '#0F6B5B' },
            { title: 'ድክመት (Weaknesses)', items: block.weaknesses, bg: 'bg-[#FDF2F2]', accent: '#9E2A2B' },
            { title: 'ዕድል (Opportunities)', items: block.opportunities, bg: 'bg-[#F0F4FE]', accent: '#2548A8' },
            { title: 'ሥጋት (Threats)', items: block.threats, bg: 'bg-[#FEF7EB]', accent: '#B45309' },
          ].map((quad, idx) => (
            <div
              key={quad.title}
              className={`p-5 ${quad.bg} ${idx >= 2 ? 'border-t border-[#DFD8CA]' : ''} ${
                idx % 2 === 1 ? 'sm:border-l sm:border-[#DFD8CA]' : ''
              }`}
            >
              <h4 className="font-display text-sm font-bold mb-3" style={{ color: quad.accent }}>
                {quad.title}
              </h4>
              <ul className="space-y-1.5 text-sm text-[#1A2230]">
                {quad.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-bold" style={{ color: quad.accent }}>
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      );

    case 'brandColors':
      return (
        <motion.div {...revealProps} className="my-5 grid sm:grid-cols-3 gap-4">
          {block.items.map((swatch) => (
            <motion.div
              key={swatch.hex}
              whileHover={{ y: -3 }}
              className="border border-[#DFD8CA] rounded-xl overflow-hidden bg-[#FFFFFF] shadow-xs"
            >
              <div
                className="h-24 p-3.5 flex items-end justify-between"
                style={{ backgroundColor: swatch.hex }}
              >
                <span
                  className={`font-mono-num text-xs font-semibold ${
                    swatch.darkText ? 'text-[#0F2942]' : 'text-[#FAF8F4]'
                  }`}
                >
                  {swatch.hex}
                </span>
              </div>
              <div className="p-4">
                <div className="text-sm font-bold text-[#0F2942]">{swatch.name}</div>
                <div className="text-xs text-[#667385] mt-0.5">{swatch.role}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      );

    case 'orgChart':
      return (
        <motion.div
          {...revealProps}
          style={{ backgroundColor: theme.softBg, borderColor: theme.border }}
          className="my-6 p-5 sm:p-6 border rounded-xl"
        >
          <div
            className="font-display text-sm sm:text-base font-bold mb-5"
            style={{ color: theme.text }}
          >
            {block.title}
          </div>
          <div className="flex flex-col items-center">
            <div
              className="px-5 py-3 text-white font-semibold text-sm rounded-lg text-center shadow-sm"
              style={{
                backgroundImage: `linear-gradient(135deg, ${theme.gradientFrom}, ${theme.gradientTo})`,
              }}
            >
              {block.root}
            </div>
            <div
              className="w-[2px] h-5 rounded-full"
              style={{ backgroundColor: theme.solid }}
              aria-hidden="true"
            />
            <div
              className={`w-full grid gap-3 ${
                block.branches.length <= 2
                  ? 'sm:grid-cols-2 max-w-2xl'
                  : 'sm:grid-cols-2 lg:grid-cols-5'
              }`}
            >
              {block.branches.map((branch) => (
                <motion.div
                  key={branch.label}
                  whileHover={{ y: -2 }}
                  style={{ borderColor: theme.border, borderTopColor: theme.solid }}
                  className="bg-[#FFFFFF] border border-t-[3px] rounded-lg p-3.5 shadow-xs"
                >
                  <div className="text-xs sm:text-sm font-bold text-[#0F2942] mb-2">
                    {branch.label}
                  </div>
                  {branch.sub && (
                    <ul className="space-y-1 text-xs text-[#465365]">
                      {branch.sub.map((s) => (
                        <li key={s} className="flex items-start gap-1.5">
                          <span style={{ color: theme.solid }} className="font-bold">
                            ·
                          </span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
          {block.note && (
            <p className="mt-4 text-xs text-[#536073] leading-relaxed">{block.note}</p>
          )}
        </motion.div>
      );

    case 'raci':
      return (
        <InteractiveRaci
          legend={block.legend}
          headers={block.headers}
          rows={block.rows}
          theme={theme}
        />
      );

    case 'riskMatrix':
      return (
        <InteractiveRiskMatrix
          title={block.title}
          note={block.note}
          rows={block.rows}
          theme={theme}
        />
      );

    case 'weeklyKpiInteractive':
      return <WeeklyKpiForm />;

    case 'charterSign':
      return (
        <motion.div {...revealProps} className="my-6 space-y-5">
          <div
            className="overflow-x-auto bg-[#FFFFFF] border rounded-xl shadow-xs"
            style={{ borderColor: theme.border }}
          >
            <table className="w-full text-sm text-left min-w-[560px]">
              <thead>
                <tr
                  className="text-white text-xs font-semibold"
                  style={{
                    backgroundImage: `linear-gradient(90deg, ${theme.gradientFrom}, ${theme.gradientTo})`,
                  }}
                >
                  <th className="py-3 px-4 w-12">ተ.ቁ</th>
                  <th className="py-3 px-4">ስም (ሙሉ)</th>
                  <th className="py-3 px-4">ኃላፊነት</th>
                  <th className="py-3 px-4 w-32">ፊርማ</th>
                  <th className="py-3 px-4 w-28">ቀን</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEAE0]">
                {block.signatories.map((s) => (
                  <tr key={s.index} className="hover:bg-[#FAF8F4] transition-colors">
                    <td
                      className="py-3.5 px-4 font-mono-num font-bold"
                      style={{ color: theme.solid }}
                    >
                      {s.index}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#0F2942]">{s.name}</td>
                    <td className="py-3.5 px-4 text-[#465365]">{s.role}</td>
                    <td className="py-3.5 px-4 border-b border-dashed border-[#CBBFA3]" />
                    <td className="py-3.5 px-4 border-b border-dashed border-[#CBBFA3]" />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {block.witnesses.map((w) => (
              <div
                key={w}
                className="p-4 bg-[#FFFFFF] border border-[#DFD8CA] rounded-xl flex items-center justify-between text-xs text-[#536073]"
              >
                <span className="font-semibold text-[#0F2942]">{w}</span>
                <span>ስምና ፊርማ ___________________</span>
              </div>
            ))}
          </div>
        </motion.div>
      );

    case 'references':
      return (
        <div className="mt-8 pt-5 border-t border-[#DFD8CA]">
          {block.title && (
            <h4 className="font-display text-sm font-bold text-[#0F2942] mb-3">{block.title}</h4>
          )}
          <ul className="space-y-2 text-xs text-[#536073]">
            {block.items.map((ref) => (
              <li key={ref.id} className="flex items-start gap-2">
                <span
                  className="font-mono-num font-semibold shrink-0"
                  style={{ color: theme.solid }}
                >
                  {ref.id}
                </span>
                {ref.url ? (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#0F2942] underline decoration-[#D6CBB3] underline-offset-4 break-all"
                  >
                    <span>{ref.text}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                ) : (
                  <span>{ref.text}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      );

    default:
      return null;
  }
}
