import { useState } from 'react';
import { SOLUTIONS, type SolutionCategory } from '../data/beagleData';

const FILTER_OPTIONS: { id: SolutionCategory; label: string }[] = [
  { id: 'all', label: 'All Solutions' },
  { id: 'broadcast', label: 'Live Broadcast & REMI' },
  { id: 'enterprise', label: 'Enterprise & Infrastructure' },
];

export function SolutionsSection() {
  const [filter, setFilter] = useState<SolutionCategory>('all');

  const visibleSolutions =
    filter === 'all' ? SOLUTIONS : SOLUTIONS.filter((item) => item.category === filter);

  return (
    <section id="solutions" className="border-b border-[#272936] bg-black py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-[13px] font-medium text-[#7c7f92]">
              Core Engineering &amp; Platform Solutions
            </p>
            <h2 className="max-w-[24ch] font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.025em] text-white">
              From Live Stadium Floors to Permanent Enterprise Cores
            </h2>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter solutions by category"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option.id)}
                  className={`min-h-[38px] rounded-[2px] px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#e50914] text-white'
                      : 'text-[#b4b6c4] hover:bg-[#14151c] hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {visibleSolutions.map((solution) => {
            const spanClass =
              filter !== 'all'
                ? visibleSolutions.length === 1
                  ? 'lg:col-span-12'
                  : 'lg:col-span-6'
                : solution.span === 'span-7'
                  ? 'lg:col-span-7'
                  : solution.span === 'span-5'
                    ? 'lg:col-span-5'
                    : 'lg:col-span-6';

            return (
              <article
                key={solution.index}
                className={`print-surface flex flex-col justify-between gap-5 rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-7 transition-colors duration-150 hover:border-[#3b3e52] ${spanClass}`}
              >
                <div>
                  <p className="mb-3 text-xs font-medium text-[#7c7f92]">
                    {solution.categoryLabel}
                  </p>

                  <h3 className="font-display text-[21px] font-bold leading-[1.25] tracking-[-0.015em] text-white">
                    {solution.title}
                  </h3>

                  <p className="mt-3 max-w-[64ch] text-[15px] leading-[1.65] text-[#b4b6c4]">
                    {solution.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-3 border-t border-[#272936] pt-5">
                    {solution.highlights.map((hl) => (
                      <li key={hl.label} className="text-[14px] leading-[1.55] text-[#b4b6c4]">
                        <strong className="font-semibold text-white">{hl.label}:</strong>{' '}
                        {hl.detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="border-t border-[#272936] pt-4 font-mono text-xs text-[#7c7f92]">
                  {solution.specLine}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
