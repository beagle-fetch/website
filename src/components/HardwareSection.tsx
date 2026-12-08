export function HardwareSection() {
  return (
    <section id="hardware" className="border-b border-[#272936] bg-black py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-[13px] font-medium text-[#7c7f92]">
              Hardware Lifecycle &amp; 24/7 Operations
            </p>
            <h2 className="max-w-[26ch] font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.025em] text-white">
              Rentals, In-House Configuration, and Proactive Network Defense
            </h2>
          </div>
          <p className="max-w-[50ch] text-[15px] leading-[1.65] text-[#b4b6c4]">
            Every router, switch, Appear chassis, Peplink kit, and Beagle Fetch server ships
            pre-coded, burn-in tested, and monitored around the clock by our own engineers.
          </p>
        </div>

        {/* 3-Part Asymmetric Structural Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <article className="print-surface flex flex-col justify-between rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-7 lg:col-span-6">
            <div>
              <p className="font-mono text-xs text-[#7c7f92]">Short-Term &amp; Seasonal</p>
              <h3 className="mt-2 font-display text-[21px] font-bold text-white">
                Hardware Rentals with 24/7 Live Support
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#b4b6c4]">
                Need broadcast-grade infrastructure for a single tournament weekend, parade, or full
                sports season without capital lock-in? We rent pre-staged network and video kits
                backed by continuous real-time monitoring and engineering support.
              </p>
              <ul className="mt-5 grid gap-2.5 border-t border-[#272936] pt-4 text-[14px] text-[#b4b6c4]">
                <li>
                  <strong className="font-semibold text-white">Appear &amp; Video Kits:</strong>{' '}
                  X10/X20 encoders/decoders, SRT gateways, and Beagle Fetch appliances ready to rack.
                </li>
                <li>
                  <strong className="font-semibold text-white">Peplink &amp; Starlink Kits:</strong>{' '}
                  Multi-5G + Starlink Flat High Performance / Enterprise SpeedFusion flypacks and
                  mobile vans.
                </li>
                <li>
                  <strong className="font-semibold text-white">Cisco &amp; Arista Core Gear:</strong>{' '}
                  10G/100GbE broadcast switches, BGP edge routers, HPE, and Fortinet high-density
                  event kits.
                </li>
              </ul>
            </div>
            <p className="mt-6 border-t border-[#272936] pt-4 font-mono text-xs text-[#7c7f92]">
              Single-Event · Full Season · Appear · Peplink · Starlink · Cisco &amp; Arista
            </p>
          </article>

          <article className="print-surface flex flex-col justify-between rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-7 lg:col-span-6">
            <div>
              <p className="font-mono text-xs text-[#7c7f92]">
                Registered Cisco &amp; Peplink Partner · Supply Chain &amp; Staging
              </p>
              <h3 className="mt-2 font-display text-[21px] font-bold text-white">
                Hardware Sales, Global Sourcing &amp; In-House Coding
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#b4b6c4]">
                As a registered Cisco and Peplink partner, we source mission-critical enterprise and
                broadcast equipment—including hard-to-find lead-time gear—and code, configure, and
                lab-validate every device in-house to your exact specifications before it leaves our
                bench.
              </p>
              <ul className="mt-5 grid gap-2.5 border-t border-[#272936] pt-4 text-[14px] text-[#b4b6c4]">
                <li>
                  <strong className="font-semibold text-white">Turn-Key Bench Staging:</strong>{' '}
                  Custom Cisco/Arista routing &amp; PTP profiles, Peplink SpeedFusion tunnels,
                  Starlink Enterprise provisioning, and Appear presets loaded prior to delivery.
                </li>
                <li>
                  <strong className="font-semibold text-white">Vendor-Agnostic R&amp;D:</strong>{' '}
                  Have a new platform you want to evaluate? Our CCIE team will test and qualify it
                  alongside your engineers.
                </li>
                <li>
                  <strong className="font-semibold text-white">Broadcast &amp; Campus Gear:</strong>{' '}
                  Core switches, firewalls, Starlink terminals, IPTV/STB endpoints, and pro displays.
                </li>
              </ul>
            </div>
            <p className="mt-6 border-t border-[#272936] pt-4 font-mono text-xs text-[#7c7f92]">
              In-House Configuration · Burn-In Tested · Cisco · Arista · Appear · Peplink · Starlink
            </p>
          </article>

          {/* Full-Width 24/7 Proactive Monitoring Band */}
          <article className="print-surface rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-7 lg:col-span-12">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs text-[#7c7f92]">
                  Always-On Engineering Oversight
                </p>
                <h3 className="mt-2 font-display text-[21px] font-bold text-white">
                  24/7 Proactive Technical Support &amp; Real-Time Monitoring
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#b4b6c4]">
                  We don&apos;t just build networks; we defend their uptime. Every link, tunnel,
                  Appear transport stream, and Beagle Fetch gateway we provision is continuously
                  monitored by our engineering team to detect and resolve degradations before they
                  ever impact a live broadcast or corporate user.
                </p>
              </div>
              <dl className="grid grid-cols-1 gap-4 border-t border-[#272936] pt-5 sm:grid-cols-3 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                <div>
                  <dt className="font-mono text-base font-semibold text-white">Live Telemetry</dt>
                  <dd className="mt-1 text-xs leading-[1.5] text-[#b4b6c4]">
                    Continuous tracking of uptime, RTT, jitter, and packet loss.
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-base font-semibold text-white">Stream Health</dt>
                  <dd className="mt-1 text-xs leading-[1.5] text-[#b4b6c4]">
                    SRT retransmissions, CC errors, and client decode monitoring.
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-base font-semibold text-white">CCIE Escalation</dt>
                  <dd className="mt-1 text-xs leading-[1.5] text-[#b4b6c4]">
                    Direct access to senior service-provider engineers, 24/7.
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
