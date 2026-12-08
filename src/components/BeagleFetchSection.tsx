import { useState } from 'react';
import { Printer } from 'lucide-react';
import {
  FETCH_CAPABILITIES,
  FETCH_SIGNAL_STAGES,
  FETCH_SPEC_TABLE,
  FETCH_USE_CASES,
  type FetchSignalStage,
} from '../data/beagleData';

type FetchView = 'capabilities' | 'use-cases' | 'specifications';

export function BeagleFetchSection() {
  const [activeStage, setActiveStage] = useState<FetchSignalStage['id']>('core');
  const [activeTab, setActiveTab] = useState<FetchView>('capabilities');

  const selectedStage =
    FETCH_SIGNAL_STAGES.find((stage) => stage.id === activeStage) ?? FETCH_SIGNAL_STAGES[1];

  return (
    <section id="fetch" className="border-b border-[#272936] bg-black py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Top Proposition & Interactive Signal Flow Split */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="mb-3 flex flex-wrap items-center gap-2 text-[13px] text-[#b4b6c4]">
              <span className="font-semibold text-white">Beagle Fetch</span>
              <span aria-hidden="true" className="text-[#7c7f92]">·</span>
              <span>SMPTE ST 2110, SRT &amp; Multicast Gateway</span>
            </p>

            <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white">
              Uncompressed ST 2110 to Every Set-Top Box in One Platform
            </h2>

            <p className="mt-5 text-[15.5px] leading-[1.68] text-[#b4b6c4]">
              Beagle Fetch ingests uncompressed SMPTE ST 2110, encrypted SRT, and UDP Multicast
              feeds—including direct contribution from Appear encoders and Peplink links—composes
              GPU-accelerated up to 49-up mosaic walls, and delivers simultaneously to sub-second
              WebRTC control rooms, outbound broadcast relays, and hardware Set-Top Boxes without
              stacking single-purpose appliances.
            </p>

            <div className="no-print mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex min-h-[42px] items-center justify-center rounded-[2px] bg-[#e50914] px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#c80812] whitespace-nowrap shrink-0"
              >
                Schedule Fetch Demo
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[2px] border border-[#3b3e52] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:border-white hover:bg-[#0b0b0e] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="h-4 w-4 text-[#b4b6c4]" aria-hidden="true" />
                <span>Print / Save Brochure PDF</span>
              </button>
            </div>
          </div>

          {/* Interactive Signal Architecture Panel (Inspired directly by fetch.beagle.net/brochure.html) */}
          <div className="print-surface rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#272936] pb-3.5">
              <h3 className="font-display text-[15px] font-semibold text-white">
                Unified Signal Architecture
              </h3>
              <span className="font-mono text-xs text-[#7c7f92]">
                Select any stage to inspect protocols
              </span>
            </div>

            {/* Interactive SVG Signal Flow Diagram */}
            <svg
              viewBox="0 0 600 220"
              role="img"
              aria-label="Beagle Fetch unified signal path from Broadcast Ingest through Multi-GPU Core to WebRTC, ST 2110, and STB Delivery"
              className="block h-auto w-full"
            >
              {/* Connecting lines */}
              <line x1="176" y1="108" x2="216" y2="108" stroke="#3b3e52" strokeWidth="1.5" />
              <polygon points="216,104 224,108 216,112" fill="#e50914" />
              <line x1="376" y1="108" x2="416" y2="108" stroke="#3b3e52" strokeWidth="1.5" />
              <polygon points="416,104 424,108 416,112" fill="#e50914" />

              {/* Stage 1: Ingest */}
              <g
                onClick={() => setActiveStage('ingest')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveStage('ingest');
                  }
                }}
                aria-label="Inspect Ingest Stage"
              >
                <rect
                  x="10"
                  y="16"
                  width="166"
                  height="184"
                  rx="3"
                  fill={activeStage === 'ingest' ? '#14151c' : '#08080b'}
                  stroke={activeStage === 'ingest' ? '#e50914' : '#272936'}
                  strokeWidth={activeStage === 'ingest' ? '1.75' : '1'}
                />
                <text x="24" y="42" fill="#7c7f92" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  INGEST
                </text>
                <text x="24" y="64" fill="#ffffff" fontSize="13" fontWeight="700" fontFamily="'TWK Lausanne Pan', 'TWK Lausanne', 'Plus Jakarta Sans', sans-serif">
                  Broadcast IP Sources
                </text>
                <line x1="24" y1="76" x2="162" y2="76" stroke="#272936" strokeWidth="1" />
                <text x="24" y="98" fill="#b4b6c4" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  ST 2110 Rivermax
                </text>
                <text x="24" y="120" fill="#b4b6c4" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  NMOS IS-04 / IS-05
                </text>
                <text x="24" y="142" fill="#b4b6c4" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  SRT AES-128 / 256
                </text>
                <text x="24" y="164" fill="#b4b6c4" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  UDP Multicast / TS
                </text>
                <text x="24" y="186" fill="#7c7f92" fontSize="10" fontFamily="'TWK Lausanne Pan', 'TWK Lausanne', 'DM Sans', sans-serif">
                  Appear &amp; Peplink Ready
                </text>
              </g>

              {/* Stage 2: Core */}
              <g
                onClick={() => setActiveStage('core')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveStage('core');
                  }
                }}
                aria-label="Inspect Beagle Fetch Core Stage"
              >
                <rect
                  x="224"
                  y="16"
                  width="152"
                  height="184"
                  rx="3"
                  fill={activeStage === 'core' ? '#14151c' : '#08080b'}
                  stroke={activeStage === 'core' ? '#e50914' : '#272936'}
                  strokeWidth={activeStage === 'core' ? '1.75' : '1'}
                />
                <text x="238" y="42" fill="#e50914" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  CORE
                </text>
                <text x="238" y="64" fill="#ffffff" fontSize="13" fontWeight="700" fontFamily="'TWK Lausanne Pan', 'TWK Lausanne', 'Plus Jakarta Sans', sans-serif">
                  Beagle Fetch
                </text>
                <line x1="238" y1="76" x2="362" y2="76" stroke="#272936" strokeWidth="1" />
                <text x="238" y="98" fill="#b4b6c4" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  NVIDIA NVENC / CUDA
                </text>
                <text x="238" y="120" fill="#b4b6c4" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  49-Up Mosaic Engine
                </text>
                <text x="238" y="142" fill="#b4b6c4" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  Multi-Tenant RBAC
                </text>
                <text x="238" y="164" fill="#b4b6c4" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  Dual-Direct HA Sync
                </text>
                <text x="238" y="186" fill="#7c7f92" fontSize="10" fontFamily="'TWK Lausanne Pan', 'TWK Lausanne', 'DM Sans', sans-serif">
                  Linux · Docker · Proxmox
                </text>
              </g>

              {/* Stage 3: Delivery */}
              <g
                onClick={() => setActiveStage('delivery')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveStage('delivery');
                  }
                }}
                aria-label="Inspect Delivery Stage"
              >
                <rect
                  x="424"
                  y="16"
                  width="166"
                  height="184"
                  rx="3"
                  fill={activeStage === 'delivery' ? '#14151c' : '#08080b'}
                  stroke={activeStage === 'delivery' ? '#e50914' : '#272936'}
                  strokeWidth={activeStage === 'delivery' ? '1.75' : '1'}
                />
                <text x="438" y="42" fill="#7c7f92" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  DELIVERY
                </text>
                <text x="438" y="64" fill="#ffffff" fontSize="13" fontWeight="700" fontFamily="'TWK Lausanne Pan', 'TWK Lausanne', 'Plus Jakarta Sans', sans-serif">
                  Every Screen &amp; Relay
                </text>
                <line x1="438" y1="76" x2="576" y2="76" stroke="#272936" strokeWidth="1" />
                <text x="438" y="98" fill="#b4b6c4" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  WebRTC (WHEP) &lt;1s
                </text>
                <text x="438" y="120" fill="#b4b6c4" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  Stalker / MAG STBs
                </text>
                <text x="438" y="142" fill="#b4b6c4" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  ST 2110 / RTP Mosaic
                </text>
                <text x="438" y="164" fill="#b4b6c4" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  SRT / RTMP / UDP Out
                </text>
                <text x="438" y="186" fill="#7c7f92" fontSize="10" fontFamily="'TWK Lausanne Pan', 'TWK Lausanne', 'DM Sans', sans-serif">
                  Per-MAC Tenant Lock
                </text>
              </g>
            </svg>

            {/* Stage Selector Buttons + Live Technical Inspector */}
            <div className="mt-4 border-t border-[#272936] pt-4">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {FETCH_SIGNAL_STAGES.map((stage) => {
                  const active = stage.id === activeStage;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveStage(stage.id)}
                      className={`min-h-[36px] rounded-[2px] border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'border-[#e50914] bg-[#e50914] text-white'
                          : 'border-[#272936] bg-black text-[#b4b6c4] hover:border-[#3b3e52] hover:text-white'
                      }`}
                    >
                      {stage.label}
                    </button>
                  );
                })}
              </div>

              <p className="text-[14px] leading-[1.6] text-[#b4b6c4]">{selectedStage.summary}</p>
              <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {selectedStage.protocols.map((protocol) => (
                  <li
                    key={protocol}
                    className="font-mono text-[12px] leading-[1.5] text-[#b4b6c4]"
                  >
                    <span className="text-[#e50914]" aria-hidden="true">
                      –{' '}
                    </span>
                    {protocol}
                  </li>
                ))}
              </ul>
              <p className="mt-3 font-mono text-[11.5px] text-[#7c7f92]">
                {selectedStage.hardwareNote}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Key Beagle Fetch Metrics */}
        <dl className="mt-12 grid grid-cols-1 gap-6 border-y border-[#272936] py-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="font-mono text-xl font-semibold text-white tabular-nums">ST 2110 &amp; SRT</dt>
            <dd className="mt-1 text-[13.5px] text-[#b4b6c4]">
              Uncompressed IP video via Rivermax GPUDirect / CUDA alongside encrypted SRT and UDP multicast.
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xl font-semibold text-white tabular-nums">Up to 49-Up</dt>
            <dd className="mt-1 text-[13.5px] text-[#b4b6c4]">
              GPU-composited mosaic walls with UMD labels, PGM/PVW tally borders, live audio meters, and clocks.
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xl font-semibold text-white tabular-nums">&lt; 1s WebRTC</dt>
            <dd className="mt-1 text-[13.5px] text-[#b4b6c4]">
              Sub-second WHEP browser multiviewing with automatic HLS fallback and per-viewer QoE telemetry.
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xl font-semibold text-white tabular-nums">MAG to 4K TV</dt>
            <dd className="mt-1 text-[13.5px] text-[#b4b6c4]">
              Built-in Stalker / Ministra STB portal with per-MAC tenant isolation and automatic H.264/AAC fallback.
            </dd>
          </div>
        </dl>

        {/* Interactive Brochure Tabs: Capabilities / Use Cases / Technical Specifications */}
        <div className="mt-12">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Built for Every Link in the Broadcast Chain
              </h3>
              <p className="mt-1 text-sm text-[#b4b6c4]">
                Deploys on bare-metal Linux servers, Proxmox LXC/VM, or Docker with NVIDIA Container
                Toolkit and ConnectX networking.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Beagle Fetch technical sections"
              className="no-print inline-flex w-fit flex-wrap items-center gap-1 rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-1"
            >
              {(
                [
                  { id: 'capabilities', label: 'Capabilities' },
                  { id: 'use-cases', label: 'Deployment Use Cases' },
                  { id: 'specifications', label: 'Technical Specifications' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[38px] rounded-[2px] px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

          {/* Tab 1: Capabilities Bento Grid */}
          {activeTab === 'capabilities' && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {FETCH_CAPABILITIES.map((cap) => (
                <article
                  key={cap.index}
                  className={`print-surface flex flex-col justify-between gap-4 rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-7 ${cap.span}`}
                >
                  <div>
                    <p className="mb-2 font-mono text-xs text-[#7c7f92]">
                      {cap.title}
                    </p>
                    <h4 className="font-display text-[19px] font-bold leading-[1.25] text-white">
                      {cap.headline}
                    </h4>
                    <p className="mt-2.5 max-w-[68ch] text-[14.5px] leading-[1.6] text-[#b4b6c4]">
                      {cap.description}
                    </p>
                    <ul
                      className={`mt-5 grid gap-3 border-t border-[#272936] pt-4 ${
                        cap.span === 'lg:col-span-12' ? 'md:grid-cols-2 md:gap-x-8' : 'grid-cols-1'
                      }`}
                    >
                      {cap.bullets.map((bullet) => (
                        <li key={bullet.lead} className="text-[13.5px] leading-[1.55] text-[#b4b6c4]">
                          <strong className="font-semibold text-white">{bullet.lead}:</strong>{' '}
                          {bullet.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="border-t border-[#272936] pt-3.5 font-mono text-xs text-[#7c7f92]">
                    {cap.meta}
                  </p>
                </article>
              ))}
            </div>
          )}

          {/* Tab 2: Use Cases */}
          {activeTab === 'use-cases' && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {FETCH_USE_CASES.map((item) => (
                <article
                  key={item.title}
                  className="print-surface rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-7"
                >
                  <p className="text-xs font-medium text-[#7c7f92]">{item.domain}</p>
                  <h4 className="mt-1.5 font-display text-[19px] font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#b4b6c4]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          )}

          {/* Tab 3: Technical Specifications Table */}
          {activeTab === 'specifications' && (
            <div className="print-surface overflow-x-auto rounded-[4px] border border-[#272936] bg-[#0b0b0e]">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#272936] bg-[#14151c]">
                    <th className="w-[230px] px-5 py-3.5 text-xs font-semibold text-[#7c7f92]">
                      Subsystem
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold text-[#7c7f92]">
                      Supported Standards &amp; Capabilities
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {FETCH_SPEC_TABLE.map((row, idx) => (
                    <tr
                      key={row.subsystem}
                      className={idx !== FETCH_SPEC_TABLE.length - 1 ? 'border-b border-[#272936]' : ''}
                    >
                      <th className="px-5 py-4 align-top font-semibold text-white">
                        {row.subsystem}
                      </th>
                      <td className="px-5 py-4 align-top leading-[1.6] text-[#b4b6c4] tabular-nums">
                        {row.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
