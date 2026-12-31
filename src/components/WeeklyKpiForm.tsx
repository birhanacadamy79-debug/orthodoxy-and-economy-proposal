import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { pillarThemes } from '../theme/colors';

type StatusValue = 'green' | 'yellow' | 'red' | '';

interface KpiEntry {
  metric: string;
  target: string;
  actual: string;
  status: StatusValue;
  note: string;
}

interface PillarKpiState {
  id: string;
  label: string;
  leader: string;
  entries: KpiEntry[];
}

const DEFAULT_KPI_STATE: PillarKpiState[] = [
  {
    id: 'p1',
    label: 'ምሰሶ 1 (አምባሳደሮችና ይዘት)',
    leader: 'ፍቅር',
    entries: [
      { metric: 'ንቁ አምባሳደሮች', target: '10–30', actual: '', status: '', note: '' },
      { metric: 'የገቡ / የተቀበሉ ማስገቢያዎች', target: '60–85%', actual: '', status: '', note: '' },
      { metric: 'አዲስ የተረጋገጡ ነጋዴዎች', target: '—', actual: '', status: '', note: '' },
      { metric: 'የተለጠፉ ይዘቶች', target: '7', actual: '', status: '', note: '' },
      { metric: 'አዲስ ተከታዮች', target: '—', actual: '', status: '', note: '' },
    ],
  },
  {
    id: 'p2',
    label: 'ምሰሶ 2 (የሰው ኃይልና አካዳሚ)',
    leader: 'ሄኖክ',
    entries: [
      { metric: 'አዲስ ሥራ ፈላጊዎች', target: '—', actual: '', status: '', note: '' },
      { metric: 'የሥልጠና ተሳትፎ (%)', target: '80%+', actual: '', status: '', note: '' },
      { metric: 'የተገመገመ CV', target: '—', actual: '', status: '', note: '' },
      { metric: 'አዲስ የተረጋገጡ አሠሪዎች', target: '—', actual: '', status: '', note: '' },
      { metric: 'ሥራ ያገኙ', target: '—', actual: '', status: '', note: '' },
    ],
  },
  {
    id: 'p3',
    label: 'ምሰሶ 3 (ሚዲያና ቴክኖሎጂ)',
    leader: 'እንዳዓለም',
    entries: [
      { metric: 'የተለቀቁ ቪዲዮዎች', target: '5–7', actual: '', status: '', note: '' },
      { metric: 'በወቅቱ የተጠናቀቀ ሥራ (%)', target: '80–90%', actual: '', status: '', note: '' },
      { metric: 'ንቁ ሚዲያ በጎ ፈቃደኞች', target: '8–15', actual: '', status: '', note: '' },
      { metric: 'አዲስ የድር ዝርዝሮች', target: '—', actual: '', status: '', note: '' },
      { metric: 'የቴክኒክ ችግሮች / የተፈቱ', target: '—', actual: '', status: '', note: '' },
    ],
  },
  {
    id: 'p4',
    label: 'ምሰሶ 4 (አቅርቦትና B2B ንግድ)',
    leader: 'ኢየሩሳሌም',
    entries: [
      { metric: 'አዲስ የተረጋገጡ አቅራቢዎች', target: '—', actual: '', status: '', note: '' },
      { metric: 'የታተመ የዋጋ መረጃ', target: '1', actual: '', status: '', note: '' },
      { metric: 'የቀረቡ / የተመለሱ RFQ', target: '70–90%', actual: '', status: '', note: '' },
      { metric: 'የB2B ግንኙነቶች', target: '—', actual: '', status: '', note: '' },
      { metric: 'የአቅራቢ ቅሬታዎች', target: '0', actual: '', status: '', note: '' },
    ],
  },
  {
    id: 'p5',
    label: 'ምሰሶ 5 (ሕግና ፀረ-ማጭበርበር)',
    leader: '[5ኛው አመራር]',
    entries: [
      { metric: 'አዲስ ቅሬታዎች (ቀይ/ብርቱካናማ/ቢጫ)', target: '—', actual: '', status: '', note: '' },
      { metric: 'በጊዜ የተመለሱ (%)', target: '85–95%', actual: '', status: '', note: '' },
      { metric: 'የተጣሩ ማስታወቂያዎች', target: '100%', actual: '', status: '', note: '' },
      { metric: 'የተሰጡ የሕግ ምክሮች', target: '—', actual: '', status: '', note: '' },
      { metric: 'የግል መረጃ ክስተቶች', target: '0', actual: '', status: '', note: '' },
    ],
  },
];

const STORAGE_KEY = 'oe_proposal_weekly_kpi_v1';

export function WeeklyKpiForm() {
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [weekLabel, setWeekLabel] = useState('');
  const [blockers, setBlockers] = useState('');
  const [priorities, setPriorities] = useState('');
  const [pillars, setPillars] = useState<PillarKpiState[]>(DEFAULT_KPI_STATE);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.pillars) setPillars(parsed.pillars);
        if (parsed.weekLabel) setWeekLabel(parsed.weekLabel);
        if (parsed.blockers) setBlockers(parsed.blockers);
        if (parsed.priorities) setPriorities(parsed.priorities);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ weekLabel, blockers, priorities, pillars })
      );
    } catch {
      // Ignore storage errors
    }
  }, [weekLabel, blockers, priorities, pillars]);

  const current = pillars[activePillarIdx];

  const updateEntry = (entryIdx: number, field: keyof KpiEntry, value: string) => {
    setPillars((prev) =>
      prev.map((p, pIdx) => {
        if (pIdx !== activePillarIdx) return p;
        return {
          ...p,
          entries: p.entries.map((e, eIdx) =>
            eIdx === entryIdx ? { ...e, [field]: value } : e
          ),
        };
      })
    );
  };

  const resetAll = () => {
    setPillars(DEFAULT_KPI_STATE);
    setWeekLabel('');
    setBlockers('');
    setPriorities('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const statusButtons: { value: StatusValue; label: string; activeClass: string }[] = [
    {
      value: 'green',
      label: 'አረንጓዴ',
      activeClass: 'bg-emerald-800 text-white border-emerald-800',
    },
    {
      value: 'yellow',
      label: 'ቢጫ',
      activeClass: 'bg-amber-700 text-white border-amber-700',
    },
    {
      value: 'red',
      label: 'ቀይ',
      activeClass: 'bg-rose-800 text-white border-rose-800',
    },
  ];

  const activeTheme = pillarThemes[activePillarIdx + 1] ?? pillarThemes[1];

  return (
    <div
      className="bg-[#FFFFFF] border border-[#E2D8C3] rounded-xl overflow-hidden my-6 shadow-xs transition-colors"
      style={{ borderTopWidth: '3px', borderTopColor: activeTheme.solid }}
    >
      <div
        className="p-4 sm:p-5 border-b border-[#E2D8C3] flex flex-wrap items-center justify-between gap-3 transition-colors"
        style={{ backgroundColor: activeTheme.softBg }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs font-semibold" style={{ color: activeTheme.text }}>
            ሳምንት / ቀን፡
          </label>
          <input
            type="text"
            value={weekLabel}
            onChange={(e) => setWeekLabel(e.target.value)}
            placeholder="ለምሳሌ፡ ሳምንት 4 · የካቲት 2019"
            className="px-3 py-1.5 text-sm bg-[#FFFFFF] border rounded-md text-[#1A2230] focus:outline-none focus:ring-2 focus:ring-offset-0"
            style={{ borderColor: activeTheme.border }}
          />
        </div>
        <button
          onClick={resetAll}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#465365] border border-[#D6CBB3] rounded-md bg-[#FFFFFF] hover:text-[#0F2942] hover:border-[#0F2942] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>ቅጹን አጽዳ</span>
        </button>
      </div>

      {/* Pillar selector tabs */}
      <div className="flex overflow-x-auto thin-scroll border-b border-[#E2D8C3] bg-[#FBF8F1] p-1.5 gap-1.5">
        {pillars.map((p, idx) => {
          const theme = pillarThemes[idx + 1] ?? pillarThemes[1];
          const isActive = idx === activePillarIdx;
          return (
            <button
              key={p.id}
              onClick={() => setActivePillarIdx(idx)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                isActive ? 'text-white shadow-xs' : 'bg-[#FFFFFF] hover:opacity-90'
              }`}
              style={
                isActive
                  ? {
                      backgroundImage: `linear-gradient(135deg, ${theme.gradientFrom}, ${theme.gradientTo})`,
                      borderColor: theme.solid,
                    }
                  : {
                      borderColor: theme.border,
                      color: theme.text,
                      backgroundColor: '#FFFFFF',
                    }
              }
            >
              ምሰሶ {idx + 1} · {p.leader}
            </button>
          );
        })}
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-sm">
          <span className="font-bold flex items-center gap-2" style={{ color: activeTheme.text }}>
            <span
              className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: activeTheme.solid }}
              aria-hidden="true"
            />
            {current.label}
          </span>
          <span
            className="text-xs font-medium px-2.5 py-0.5 rounded-md border"
            style={{
              backgroundColor: activeTheme.softBg,
              borderColor: activeTheme.border,
              color: activeTheme.text,
            }}
          >
            ኃላፊ፡ {current.leader}
          </span>
        </div>

        <div
          className="overflow-x-auto border rounded-lg transition-colors"
          style={{ borderColor: activeTheme.border }}
        >
          <table className="w-full text-sm text-left min-w-[680px]">
            <thead>
              <tr
                className="text-white text-xs"
                style={{
                  backgroundImage: `linear-gradient(90deg, ${activeTheme.gradientFrom}, ${activeTheme.gradientTo})`,
                }}
              >
                <th className="py-2.5 px-3">አመላካች</th>
                <th className="py-2.5 px-3 w-24">ግብ</th>
                <th className="py-2.5 px-3 w-28">ውጤት</th>
                <th className="py-2.5 px-3 w-64">ሁኔታ</th>
                <th className="py-2.5 px-3">ማብራሪያ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE8D8]">
              {current.entries.map((entry, idx) => (
                <tr key={entry.metric}>
                  <td className="py-2.5 px-3 font-medium text-[#1A2230]">{entry.metric}</td>
                  <td className="py-2.5 px-3 font-mono-num text-xs text-[#465365]">{entry.target}</td>
                  <td className="py-2.5 px-3">
                    <input
                      type="text"
                      value={entry.actual}
                      onChange={(e) => updateEntry(idx, 'actual', e.target.value)}
                      placeholder="—"
                      className="w-full px-2 py-1 text-xs font-mono-num border border-[#D6CBB3] rounded bg-[#FBF8F1] focus:outline-none focus:border-[#142B4B]"
                    />
                  </td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-1">
                      {statusButtons.map((btn) => (
                        <button
                          key={btn.value}
                          type="button"
                          onClick={() =>
                            updateEntry(idx, 'status', entry.status === btn.value ? '' : btn.value)
                          }
                          className={`px-2 py-1 text-[11px] font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            entry.status === btn.value
                              ? btn.activeClass
                              : 'bg-[#FFFFFF] text-[#465365] border-[#D6CBB3] hover:border-[#142B4B]'
                          }`}
                        >
                          {btn.label}
                        </button>
                      ))}
                    </div>
                  </td>
                  <td className="py-2.5 px-3">
                    <input
                      type="text"
                      value={entry.note}
                      onChange={(e) => updateEntry(idx, 'note', e.target.value)}
                      placeholder="አጭር ማስታወሻ..."
                      className="w-full px-2 py-1 text-xs border border-[#D6CBB3] rounded bg-[#FBF8F1] focus:outline-none focus:border-[#142B4B]"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-5">
          <div>
            <label className="block text-xs font-semibold text-[#142B4B] mb-1.5">
              እንቅፋቶች እና ከሌላ ምሰሶ የሚፈለግ ድጋፍ
            </label>
            <textarea
              rows={2}
              value={blockers}
              onChange={(e) => setBlockers(e.target.value)}
              placeholder="ያጋጠሙ እንቅፋቶችን ይጻፉ..."
              className="w-full px-3 py-2 text-xs bg-[#FBF8F1] border border-[#D6CBB3] rounded-md focus:outline-none focus:border-[#142B4B]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#142B4B] mb-1.5">
              የቀጣይ ሳምንት 3 ትኩረቶች
            </label>
            <textarea
              rows={2}
              value={priorities}
              onChange={(e) => setPriorities(e.target.value)}
              placeholder="1. ... 2. ... 3. ..."
              className="w-full px-3 py-2 text-xs bg-[#FBF8F1] border border-[#D6CBB3] rounded-md focus:outline-none focus:border-[#142B4B]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
