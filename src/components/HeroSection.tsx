import { ArrowRight } from 'lucide-react';
import { HERO_PROOF_METRICS, MEDIA_ASSETS } from '../data/beagleData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="top" className="border-b border-[#272936] bg-black pt-12 pb-16 lg:pt-16 lg:pb-20">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Clean unboxed editorial metadata line */}
        <p className="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#b4b6c4]">
          <span className="font-medium text-white">Your Network&apos;s Best Friend</span>
          <span aria-hidden="true" className="text-[#7c7f92]">·</span>
          <span>Appear &amp; Peplink</span>
          <span aria-hidden="true" className="text-[#7c7f92]">·</span>
          <span>Cisco, Arista &amp; Starlink</span>
          <span aria-hidden="true" className="text-[#7c7f92]">·</span>
          <span>Beagle Fetch ST 2110</span>
        </p>

        {/* Balanced 2-Column Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <h1 className="font-display text-[clamp(2.3rem,4.1vw,3.75rem)] font-extrabold leading-[1.07] tracking-[-0.03em] text-white">
              The Live Event &amp; Broadcast Network, Solved.
            </h1>

            <p className="mt-6 max-w-[56ch] text-[16.5px] leading-[1.68] text-[#b4b6c4]">
              Beagle Networks designs, deploys, and defends zero-downtime IP networks for national
              broadcasts, remote REMI studios, and corporate enterprises. We unite{' '}
              <span className="font-medium text-white">Appear</span> video contribution,{' '}
              <span className="font-medium text-white">Peplink</span> and{' '}
              <span className="font-medium text-white">Starlink</span> bonded connectivity,{' '}
              <span className="font-medium text-white">Cisco</span> and{' '}
              <span className="font-medium text-white">Arista</span> IP fabrics, and{' '}
              <span className="font-medium text-white">Beagle Fetch</span> ST 2110-to-STB delivery.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] bg-[#e50914] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#c80812] whitespace-nowrap shrink-0"
              >
                <span>Engineer Your Production</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#fetch"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-[#3b3e52] bg-transparent px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:border-white hover:bg-[#0b0b0e] whitespace-nowrap shrink-0"
              >
                Explore Beagle Fetch
              </a>
            </div>
          </div>

          {/* Dominant Visual Focal Carrier */}
          <div className="relative overflow-hidden rounded-[4px] border border-[#272936] bg-[#0b0b0e] lg:col-span-6">
            <ResilientImage
              src={MEDIA_ASSETS.heroCommand}
              alt="Beagle Networks broadcast master control room with live sports multiviewer monitors and IP engineering consoles"
              fallbackTitle="Broadcast Master Control & IP Core"
              fallbackSub="ST 2110 · Appear · Peplink · 24/7 NOC"
              className="aspect-[16/10] w-full object-cover lg:h-full lg:aspect-auto"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-5 pt-14 pb-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display text-sm font-semibold text-white">
                  Zero-Downtime Broadcast &amp; Event Operations
                </p>
                <p className="font-mono text-xs text-[#b4b6c4] tabular-nums">
                  ST 2110 · SRT · SpeedFusion
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-[#272936] pt-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-8">
          {HERO_PROOF_METRICS.map((item) => (
            <div key={item.value}>
              <dt className="font-mono text-xl font-semibold tracking-tight text-white tabular-nums">
                {item.value}
              </dt>
              <dd className="mt-1.5 text-[13.5px] leading-[1.55] text-[#b4b6c4]">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
