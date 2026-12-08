import { useState } from 'react';
import {
  ECOSYSTEM_TOPOLOGIES,
  HARDWARE_ALLIANCES,
  MEDIA_ASSETS,
  type EcosystemTopology,
} from '../data/beagleData';
import { ResilientImage } from './ResilientImage';

export function AppearPeplinkSection() {
  const [activeId, setActiveId] = useState<EcosystemTopology['id']>('unified');
  const currentTopology =
    ECOSYSTEM_TOPOLOGIES.find((item) => item.id === activeId) ?? ECOSYSTEM_TOPOLOGIES[3];

  return (
    <section id="ecosystem" className="border-b border-[#272936] bg-[#060608] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-[13px] font-medium text-[#7c7f92]">
              Core Technology Practice · Appear · Peplink · Cisco · Arista · Starlink
            </p>
            <h2 className="max-w-[27ch] font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.025em] text-white">
              Broadcast Media, Bonded LEO &amp; Carrier-Grade IP Fabrics
            </h2>
          </div>
          <p className="max-w-[52ch] text-[15px] leading-[1.65] text-[#b4b6c4]">
            As a <strong className="font-semibold text-white">Registered Cisco and Peplink Partner</strong>,
            we combine Appear X-Platform video processing, Peplink SpeedFusion SD-WAN, Starlink
            Enterprise LEO connectivity, and CCIE-engineered Cisco and Arista switching into
            single-team deployments with zero single points of failure.
          </p>
        </div>

        {/* Two Visual Deep-Dive Partner Feature Splits */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Pillar 1: Appear */}
          <article className="print-surface flex flex-col overflow-hidden rounded-[4px] border border-[#272936] bg-[#0b0b0e]">
            <div
              role="img"
              aria-label="Appear X-Platform and SRT Broadcast Video Contribution Architecture"
              className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-[#272936] bg-[#07070a] p-6"
            >
              {/* Subtle precision broadcast grid & signal path SVG */}
              <svg
                viewBox="0 0 640 400"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <pattern id="appear-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="#1a1c26"
                      strokeWidth="0.75"
                    />
                  </pattern>
                  <radialGradient id="appear-vignette" cx="50%" cy="46%" r="65%">
                    <stop offset="0%" stopColor="#e50914" stopOpacity="0.11" />
                    <stop offset="55%" stopColor="#07070a" stopOpacity="0" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.75" />
                  </radialGradient>
                </defs>
                <rect width="640" height="400" fill="url(#appear-grid)" />
                <rect width="640" height="400" fill="url(#appear-vignette)" />
                {/* Clean horizontal transport trace lines */}
                <line x1="0" y1="200" x2="112" y2="200" stroke="#272936" strokeWidth="1" />
                <line x1="528" y1="200" x2="640" y2="200" stroke="#272936" strokeWidth="1" />
                <line x1="320" y1="112" x2="320" y2="256" stroke="#272936" strokeWidth="1" />
                <rect x="317" y="181" width="6" height="6" fill="#e50914" />
              </svg>

              {/* Top technical rail */}
              <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#7c7f92]">
                <span>X10 / X20 MEDIA PROCESSING</span>
                <span className="tabular-nums">AES-256 · ST 2022-7</span>
              </div>

              {/* Center hero APPEAR | SRT typographic lockup */}
              <div className="relative z-10 grid grid-cols-2 items-center gap-6 px-2 py-4 text-center sm:px-6">
                <div className="flex flex-col items-center">
                  <span className="font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold tracking-[0.06em] text-white leading-none">
                    APPEAR
                  </span>
                  <span className="mt-2.5 font-mono text-[11px] text-[#b4b6c4]">
                    X-Platform · ST 2110 · JPEG XS
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <span className="font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold tracking-[0.08em] text-white leading-none">
                    SRT
                  </span>
                  <span className="mt-2.5 font-mono text-[11px] text-[#b4b6c4]">
                    Low-Latency Encrypted Transport
                  </span>
                </div>
              </div>

              {/* Bottom caption line matching adjacent Beagle Fly card */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#272936]/80 pt-3 font-mono text-xs text-[#b4b6c4]">
                <span>Appear X10 &amp; X20 · High-Density IP Contribution</span>
                <span className="text-[#7c7f92]">SRT · RIST · Zixi</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <p className="mb-2 text-xs font-medium text-[#7c7f92]">
                  Broadcast Video Contribution &amp; Core Transport
                </p>
                <h3 className="font-display text-[22px] font-bold tracking-[-0.015em] text-white">
                  Appear X-Platform Engineering
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#b4b6c4]">
                  We design, stage, rent, and integrate Appear X10 and X20 modular chassis for live
                  sports contribution, REMI studio interconnect, and SDI-to-IP migration—delivering
                  unmatched channel density and hardware-grade reliability.
                </p>

                <ul className="mt-5 grid gap-3 border-t border-[#272936] pt-5 text-[14px] leading-[1.55] text-[#b4b6c4]">
                  <li>
                    <strong className="font-semibold text-white">Ultra-Low-Latency Codecs:</strong>{' '}
                    Hardware JPEG XS, AVC, and HEVC encoding/decoding built for real-time camera
                    shading, tally, and remote replay.
                  </li>
                  <li>
                    <strong className="font-semibold text-white">Native ST 2110 &amp; Hitless Protection:</strong>{' '}
                    Direct SMPTE ST 2110 IP gateways with ST 2022-7 seamless dual-path switching
                    and PTP timing synchronization.
                  </li>
                  <li>
                    <strong className="font-semibold text-white">Secure IP Contribution:</strong>{' '}
                    Multi-channel SRT, RIST, and Zixi transport engineered directly into Arista
                    media fabrics or Beagle Fetch multiviewers.
                  </li>
                </ul>
              </div>

              <p className="mt-6 border-t border-[#272936] pt-4 font-mono text-xs text-[#7c7f92]">
                Appear X10 / X20 · ST 2110 · ST 2022-7 · JPEG XS / HEVC / AVC · SRT &amp; Zixi
              </p>
            </div>
          </article>

          {/* Pillar 2: Peplink + Starlink */}
          <article className="print-surface flex flex-col overflow-hidden rounded-[4px] border border-[#272936] bg-[#0b0b0e]">
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#272936] bg-black">
              <ResilientImage
                src={MEDIA_ASSETS.peplinkFly}
                alt="Beagle Fly wire-free broadcast backhaul road case with Beagle paw emblem deployed on site at the Washington Monument overlooking the Reflecting Pool and live broadcast camera"
                fallbackTitle="Beagle Fly — Washington Monument"
                fallbackSub="Peplink SpeedFusion · Starlink LEO · 5G Bonding"
                className="h-full w-full object-cover object-[50%_46%]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-6 pt-12 pb-4">
                <p className="font-mono text-xs text-white/90">
                  Beagle Fly Deployment · Washington Monument · Peplink SpeedFusion &amp; Starlink LEO
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <p className="mb-2 text-xs font-medium text-[#7c7f92]">
                  Registered Peplink Partner · Unbreakable Multi-WAN Connectivity
                </p>
                <h3 className="font-display text-[22px] font-bold tracking-[-0.015em] text-white">
                  Peplink SD-WAN &amp; Starlink Bonding
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#b4b6c4]">
                  Whether powering an OB truck, a compact Beagle Fly backhaul kit, or multi-site
                  corporate offices, our Peplink architectures bond Starlink LEO satellite, 5G/LTE,
                  and fiber into one resilient, centrally managed tunnel.
                </p>

                <ul className="mt-5 grid gap-3 border-t border-[#272936] pt-5 text-[14px] leading-[1.55] text-[#b4b6c4]">
                  <li>
                    <strong className="font-semibold text-white">SpeedFusion Bonding &amp; WAN Smoothing:</strong>{' '}
                    Aggregate bandwidth across Starlink, multi-carrier 5G/LTE, and fiber while
                    duplicating critical packets to eliminate live video jitter.
                  </li>
                  <li>
                    <strong className="font-semibold text-white">Sub-Second Hot Failover:</strong>{' '}
                    Preserve active SRT streams, intercom sessions, and VPN tunnels seamlessly when
                    a satellite hands off or a venue fiber drop fails.
                  </li>
                  <li>
                    <strong className="font-semibold text-white">Fleetwide InControl 2 &amp; FusionHub:</strong>{' '}
                    Centralized cloud orchestration and custom FusionHub aggregation monitored 24/7
                    by Beagle&apos;s engineering NOC.
                  </li>
                </ul>
              </div>

              <p className="mt-6 border-t border-[#272936] pt-4 font-mono text-xs text-[#7c7f92]">
                MBX / Balance / MAX Transit · SpeedFusion · Starlink + 5G + Fiber · InControl 2
              </p>
            </div>
          </article>
        </div>

        {/* Dedicated Core Infrastructure Trio: Cisco, Arista & Starlink */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <article className="print-surface flex flex-col justify-between rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-6">
            <div>
              <p className="font-mono text-xs text-[#7c7f92]">
                Registered Cisco Partner · CCIE #38168
              </p>
              <h3 className="mt-2 font-display text-[19px] font-bold text-white">
                Cisco Service Provider &amp; Enterprise
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#b4b6c4]">
                Led by Cisco CCIE Service Provider engineers, we architect resilient BGP/MPLS edge
                routing, Catalyst and Nexus campus cores, and secure enterprise migrations tuned for
                deterministic uptime.
              </p>
            </div>
            <p className="mt-5 border-t border-[#272936] pt-3.5 font-mono text-[11.5px] text-[#7c7f92]">
              Cisco Catalyst · Nexus · ASR / Catalyst 8000 · BGP / MPLS
            </p>
          </article>

          <article className="print-surface flex flex-col justify-between rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-6">
            <div>
              <p className="font-mono text-xs text-[#7c7f92]">Broadcast Media Fabrics</p>
              <h3 className="mt-2 font-display text-[19px] font-bold text-white">
                Arista Low-Latency Switching
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#b4b6c4]">
                Non-blocking 100GbE and 400GbE spine-leaf networks built for uncompressed SMPTE ST
                2110 video, PTPv2 boundary clocking, high-throughput REMI storage, and scalable cloud
                EOS automation.
              </p>
            </div>
            <p className="mt-5 border-t border-[#272936] pt-3.5 font-mono text-[11.5px] text-[#7c7f92]">
              Arista 7000 Series · EOS · 100G/400GbE · PTPv2 &amp; Multicast
            </p>
          </article>

          <article className="print-surface flex flex-col justify-between rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-6">
            <div>
              <p className="font-mono text-xs text-[#7c7f92]">Rapid-Deploy LEO Satellite</p>
              <h3 className="mt-2 font-display text-[19px] font-bold text-white">
                Starlink Enterprise &amp; Mobile LEO
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#b4b6c4]">
                Managed Starlink Flat High Performance and Enterprise terminals with priority data
                plans for off-grid venues, mobile vans, and instant corporate failover—engineered
                standalone or bonded via Peplink.
              </p>
            </div>
            <p className="mt-5 border-t border-[#272936] pt-3.5 font-mono text-[11.5px] text-[#7c7f92]">
              Starlink Enterprise · Flat High Performance · Priority IP · Bonded LEO
            </p>
          </article>
        </div>

        {/* Interactive Reference Topology Switcher */}
        <div className="mt-8 rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-6 lg:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#272936] pb-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-medium text-[#7c7f92]">
                Interactive Reference Architecture
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-white">
                {currentTopology.title}
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Select reference topology"
              className="inline-flex w-fit flex-wrap items-center gap-1 rounded-[4px] border border-[#272936] bg-black p-1"
            >
              {ECOSYSTEM_TOPOLOGIES.map((item) => {
                const active = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(item.id)}
                    className={`min-h-[38px] rounded-[2px] px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#e50914] text-white'
                        : 'text-[#b4b6c4] hover:bg-[#14151c] hover:text-white'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-5 text-[14.5px] text-[#b4b6c4]">{currentTopology.subtitle}</p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {currentTopology.nodes.map((node) => (
              <div
                key={node.stage}
                className="flex flex-col justify-between rounded-[2px] border border-[#272936] bg-[#14151c]/70 p-5"
              >
                <div>
                  <p className="font-mono text-xs text-[#7c7f92]">{node.stage}</p>
                  <p className="mt-2 font-display text-[16px] font-bold text-white">{node.role}</p>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#b4b6c4]">{node.tech}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 border-t border-[#272936] pt-4 text-[13.5px] text-[#b4b6c4]">
            <strong className="font-semibold text-white">Operational Outcome:</strong>{' '}
            {currentTopology.outcome}
          </p>
        </div>

        {/* Tier-1 Hardware Alliances Strip */}
        <div className="mt-10 border-t border-[#272936] pt-8">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm font-semibold text-white">
              Tier-1 Technology Alliances &amp; In-House Certified Platforms
            </p>
            <p className="text-xs text-[#7c7f92]">
              Exploring new hardware? Our CCIE engineers test and qualify emerging platforms with
              your team.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-5">
            {HARDWARE_ALLIANCES.map((partner) => (
              <div key={partner.name} className="border-t border-[#272936] pt-3">
                <p className="font-display text-sm font-bold text-white">{partner.name}</p>
                <p className="mt-0.5 text-xs leading-[1.45] text-[#7c7f92]">{partner.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
