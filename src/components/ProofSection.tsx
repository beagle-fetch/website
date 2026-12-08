import { useState } from 'react';
import { EMMY_HONORS, MEDIA_ASSETS } from '../data/beagleData';
import { ResilientImage } from './ResilientImage';

type HonorFilter = 'all' | 'winner' | 'nominee';

export function ProofSection() {
  const [honorFilter, setHonorFilter] = useState<HonorFilter>('all');

  const winCount = EMMY_HONORS.filter((h) => h.outcome === 'winner').length;
  const nomineeCount = EMMY_HONORS.filter((h) => h.outcome === 'nominee').length;

  const visibleHonors =
    honorFilter === 'all'
      ? EMMY_HONORS
      : EMMY_HONORS.filter((honor) => honor.outcome === honorFilter);

  return (
    <section id="proof" className="border-b border-[#272936] bg-[#060608] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-[13px] font-medium text-[#7c7f92]">
              Proven Expertise &amp; Broadcast Track Record
            </p>
            <h2 className="max-w-[26ch] font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.025em] text-white">
              Trusted When Live Television Cannot Go Dark
            </h2>
          </div>
          <p className="max-w-[50ch] text-[15px] leading-[1.65] text-[#b4b6c4]">
            From centralized multi-sport REMI hubs to World Series, World Cup, and Super Bowl
            broadcasts, our networks are engineered and defended by Cisco CCIE Service Provider
            experts.
          </p>
        </div>

        {/* Flagship Case Study: Fox Sports "The Vault" */}
        <article className="print-surface overflow-hidden rounded-[4px] border border-[#272936] bg-[#0b0b0e]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="relative overflow-hidden border-b border-[#272936] bg-black lg:col-span-6 lg:border-r lg:border-b-0">
              <ResilientImage
                src={MEDIA_ASSETS.remiVault}
                alt="Centralized remote broadcast production studio with operators running replay, graphics, and audio consoles"
                fallbackTitle="Fox Sports The Vault — Centralized REMI"
                fallbackSub="NASCAR · NFL · MLB · 30+ Simultaneous Operators"
                className="aspect-[16/10] w-full object-cover lg:h-full lg:aspect-auto"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-6 pt-12 pb-4">
                <p className="font-mono text-xs text-[#b4b6c4]">
                  Case Study · Fox Sports &ldquo;The Vault&rdquo; Centralized REMI Architecture
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between p-7 lg:col-span-6 lg:p-9">
              <div>
                <p className="text-xs font-medium text-[#7c7f92]">
                  Flagship Broadcast Transformation · Remote Production
                </p>
                <h3 className="mt-2 font-display text-[24px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                  Engineering the Connectivity Behind Fox Sports &ldquo;The Vault&rdquo;
                </h3>
                <p className="mt-4 text-[15px] leading-[1.65] text-[#b4b6c4]">
                  When major broadcast networks transform how live sports are produced, they rely on
                  Beagle Networks to architect the underlying IP data pipelines. Instead of shipping
                  massive physical production crews to every venue, &ldquo;The Vault&rdquo; brings
                  high-demand broadcast operations back to one centralized production hub across
                  hundreds and thousands of miles.
                </p>

                <ul className="mt-5 grid gap-3 border-t border-[#272936] pt-5 text-[14px] leading-[1.55] text-[#b4b6c4]">
                  <li>
                    <strong className="font-semibold text-white">Multi-Sport Concurrency:</strong>{' '}
                    Simultaneous live remote pipelines supporting NASCAR, NFL, and MLB productions.
                  </li>
                  <li>
                    <strong className="font-semibold text-white">Real-Time Operator Control:</strong>{' '}
                    Up to 30 production personnel executing live graphics, EVS replay, and audio
                    operations simultaneously from a centralized home base.
                  </li>
                  <li>
                    <strong className="font-semibold text-white">IP Transformation:</strong>{' '}
                    Replaced heavy on-site physical footprints with ultra-low-latency, mission-critical
                    IP routing engineered for zero perceived lag.
                  </li>
                </ul>
              </div>

              {/* Quantified Outcome Metrics */}
              <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-[#272936] pt-5">
                <div>
                  <dt className="font-mono text-lg font-semibold text-white tabular-nums">30+</dt>
                  <dd className="mt-0.5 text-xs text-[#7c7f92]">Simultaneous hub operators</dd>
                </div>
                <div>
                  <dt className="font-mono text-lg font-semibold text-white tabular-nums">
                    3 Leagues
                  </dt>
                  <dd className="mt-0.5 text-xs text-[#7c7f92]">NASCAR, NFL &amp; MLB</dd>
                </div>
                <div>
                  <dt className="font-mono text-lg font-semibold text-white tabular-nums">
                    1,000+ mi
                  </dt>
                  <dd className="mt-0.5 text-xs text-[#7c7f92]">Low-latency IP span</dd>
                </div>
              </dl>
            </div>
          </div>
        </article>

        {/* Emmy Award Winning Service */}
        <div className="mt-12">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                2× Sports Emmy Award Winner &amp; 6× Nominee
              </h3>
              <p className="mt-1 text-sm text-[#7c7f92]">
                Recognized by the National Academy of Television Arts &amp; Sciences across MLB
                World Series, FIFA World Cup, and Super Bowl broadcasts
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter Sports Emmy honors"
              className="no-print inline-flex w-fit flex-wrap items-center gap-1 rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-1"
            >
              {(
                [
                  { id: 'all', label: `All Honors (${EMMY_HONORS.length})` },
                  { id: 'winner', label: `Wins (${winCount})` },
                  { id: 'nominee', label: `Nominations (${nomineeCount})` },
                ] as const
              ).map((tab) => {
                const active = honorFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setHonorFilter(tab.id)}
                    className={`min-h-[36px] rounded-[2px] px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#e50914] text-white'
                        : 'text-[#b4b6c4] hover:bg-[#14151c] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleHonors.map((honor) => (
              <article
                key={`${honor.year}-${honor.event}`}
                className={`print-surface flex flex-col justify-between rounded-[4px] border bg-[#0b0b0e] p-6 ${
                  honor.outcome === 'winner' ? 'border-[#3b3e52]' : 'border-[#272936]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-white tabular-nums">
                      {honor.year}
                    </span>
                    <span
                      className={
                        honor.outcome === 'winner'
                          ? 'font-semibold text-[#e50914]'
                          : 'text-[#7c7f92]'
                      }
                    >
                      {honor.distinction}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-[17px] font-bold leading-[1.28] text-white">
                    {honor.event}
                  </h4>
                  <p className="mt-1.5 font-mono text-[11px] leading-[1.45] text-[#7c7f92]">
                    {honor.category}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-[1.55] text-[#b4b6c4]">{honor.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
