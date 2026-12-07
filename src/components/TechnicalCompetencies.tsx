import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Cpu, Network, Code2 } from 'lucide-react';
import {
  CompetencyCategory,
  TECHNICAL_COMPETENCIES,
  TechnicalCompetency,
} from '../data/portfolioData';

const FILTER_TABS: { id: CompetencyCategory; label: string }[] = [
  { id: 'all', label: 'All Competencies (6)' },
  { id: 'hardware-cabling', label: 'Hardware & Cabling' },
  { id: 'software-helpdesk', label: 'Software & Helpdesk' },
  { id: 'coding-service', label: 'Coding & Service' },
];

const T568B_PINS = [
  { pin: '1', colour: 'White / Orange', pair: 'TX+', hex: '#FDBA74' },
  { pin: '2', colour: 'Orange', pair: 'TX−', hex: '#EA580C' },
  { pin: '3', colour: 'White / Green', pair: 'RX+', hex: '#86EFAC' },
  { pin: '4', colour: 'Blue', pair: 'Unused / Bi', hex: '#2563EB' },
  { pin: '5', colour: 'White / Blue', pair: 'Unused / Bi', hex: '#93C5FD' },
  { pin: '6', colour: 'Green', pair: 'RX−', hex: '#16A34A' },
  { pin: '7', colour: 'White / Brown', pair: 'Unused / Bi', hex: '#D6D3D1' },
  { pin: '8', colour: 'Brown', pair: 'Unused / Bi', hex: '#78350F' },
];

const CompetencyCard: React.FC<{ item: TechnicalCompetency }> = ({ item }) => {
  const [expanded, setExpanded] = useState(true);
  const [imgError, setImgError] = useState(false);

  return (
    <article className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 print-break-inside-avoid">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-gray-100">
        <div>
          <p className="text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-2">
            <span className="font-mono tabular-nums text-[#1D4ED8] font-semibold">{item.index}</span>
            <span aria-hidden="true">·</span>
            <span>{item.categoryLabel}</span>
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-gray-900 tracking-tight">
            {item.title}
          </h3>
          <p className="text-[15px] text-gray-600 mt-1.5 max-w-3xl leading-relaxed">
            {item.summary}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="no-print self-start inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <span>{expanded ? 'Hide Procedure' : 'View Procedure'}</span>
          {expanded ? (
            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* First-person Narrative */}
      <div className="pt-5">
        <p className="text-[15px] text-gray-700 leading-[1.7] max-w-4xl">
          {item.narrative}
        </p>

        {/* Quiet unboxed tools & standards list */}
        <p className="mt-4 text-xs text-gray-500 leading-relaxed">
          <span className="font-semibold text-gray-700">Tools &amp; Standards: </span>
          {item.toolsAndStandards.join(' · ')}
        </p>
      </div>

      {/* Expandable Detailed Step-by-Step Procedure + Visuals */}
      {expanded && (
        <div className="mt-6 pt-6 border-t border-gray-100 space-y-6">
          <div className={`grid grid-cols-1 ${item.imageUrl ? 'lg:grid-cols-12 gap-8' : ''}`}>
            {/* Procedure Steps */}
            <div className={item.imageUrl ? 'lg:col-span-7' : ''}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">
                Detailed Step-by-Step Methodology
              </h4>
              <ol className="space-y-4">
                {item.procedures.map((proc) => (
                  <li key={proc.stepNumber} className="flex gap-4">
                    <span className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums pt-0.5 shrink-0 w-16">
                      {proc.stepNumber}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{proc.action}</p>
                      <p className="text-sm text-gray-600 leading-relaxed mt-0.5">
                        {proc.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Optional Technical Photograph */}
            {item.imageUrl && (
              <div className="lg:col-span-5 flex flex-col">
                <figure className="border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
                    {!imgError ? (
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt || item.title}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-gray-500">
                        {item.id === 'cabling' ? (
                          <Network className="w-8 h-8 mb-2" aria-hidden="true" />
                        ) : (
                          <Cpu className="w-8 h-8 mb-2" aria-hidden="true" />
                        )}
                        <p className="text-xs font-medium text-gray-700">{item.title}</p>
                      </div>
                    )}
                  </div>
                  {item.imageCaption && (
                    <figcaption className="p-3 text-xs text-gray-600 leading-relaxed bg-white border-t border-gray-200">
                      {item.imageCaption}
                    </figcaption>
                  )}
                </figure>
              </div>
            )}
          </div>

          {/* T568B Pinout Reference Table for Cabling */}
          {item.id === 'cabling' && (
            <div className="pt-4 border-t border-gray-100">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
                TIA/EIA-568B RJ45 Pinout Reference
              </p>
              <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                    <tr>
                      <th className="py-2 px-3 font-medium">Pin</th>
                      <th className="py-2 px-3 font-medium">Conductor Colour</th>
                      <th className="py-2 px-3 font-medium">Signal (100BASE-TX)</th>
                      <th className="py-2 px-3 font-medium">Visual</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {T568B_PINS.map((pin) => (
                      <tr key={pin.pin}>
                        <td className="py-1.5 px-3 font-mono tabular-nums font-semibold text-gray-900">
                          {pin.pin}
                        </td>
                        <td className="py-1.5 px-3 text-gray-700">{pin.colour}</td>
                        <td className="py-1.5 px-3 font-mono text-gray-600">{pin.pair}</td>
                        <td className="py-1.5 px-3">
                          <span
                            className="inline-block w-6 h-2.5 rounded-sm border border-gray-300"
                            style={{ backgroundColor: pin.hex }}
                            aria-label={pin.colour}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* HTML/CSS IPO Sample for Basic Coding */}
          {item.codePreview && (
            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <Code2 className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Input-Process-Output &amp; HTML/CSS Practical Sample
                </p>
              </div>
              <p className="text-xs text-gray-600 mb-3">{item.codePreview.ipoNote}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded-lg overflow-hidden bg-gray-950 text-gray-100">
                  <div className="px-3 py-1.5 bg-gray-900 border-b border-gray-800 text-[11px] font-mono text-gray-400">
                    support-intake.html
                  </div>
                  <pre className="p-3.5 text-xs font-mono leading-relaxed overflow-x-auto">
                    <code>{item.codePreview.htmlSnippet}</code>
                  </pre>
                </div>
                <div className="border border-gray-200 rounded-lg overflow-hidden bg-gray-950 text-gray-100">
                  <div className="px-3 py-1.5 bg-gray-900 border-b border-gray-800 text-[11px] font-mono text-gray-400">
                    styles.css
                  </div>
                  <pre className="p-3.5 text-xs font-mono leading-relaxed overflow-x-auto">
                    <code>{item.codePreview.cssSnippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
};

export const TechnicalCompetencies: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CompetencyCategory>('all');

  const filtered =
    activeCategory === 'all'
      ? TECHNICAL_COMPETENCIES
      : TECHNICAL_COMPETENCIES.filter((c) => c.category === activeCategory);

  return (
    <section id="technical" className="py-14 md:py-16 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium text-gray-500 mb-2">
              Section 04 · Core Technical Competencies
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 text-balance">
              My Technical Abilities
            </h2>
            <p className="text-[15px] text-gray-600 mt-2 max-w-2xl leading-relaxed">
              Detailed first-person documentation of the hardware, software, networking, helpdesk, coding, and customer service skills I demonstrate in my NQF Level 4 learnership.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter technical competencies"
            className="no-print inline-flex flex-wrap items-center gap-1 p-1 bg-gray-100 border border-gray-200 rounded-lg self-start"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1D4ED8] ${
                    isActive
                      ? 'bg-white text-gray-900 shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          {filtered.map((item) => (
            <CompetencyCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
