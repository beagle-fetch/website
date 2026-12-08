export const MEDIA_ASSETS = {
  heroCommand: '/src/assets/images/hero_broadcast_command_1796764676835.jpg',
  appearRack: '/src/assets/images/appear_x20_chassis_1796766433522.jpg',
  peplinkFly: '/assets/aistudio/IMG_5488_eb9c3519.jpg',
  remiVault: '/src/assets/images/remi_vault_production_1796764678777.jpg',
} as const;

export interface ProofMetric {
  value: string;
  label: string;
}

export const HERO_PROOF_METRICS: ProofMetric[] = [
  {
    value: '2× Sports Emmy',
    label: 'Winner (2025 MLB World Series & 2019 FIFA Women’s World Cup) plus 6 Sports Emmy nominations.',
  },
  {
    value: 'CCIE #38168',
    label: 'Registered Cisco & Peplink Partner · Cisco & Arista core fabrics with in-house bench staging.',
  },
  {
    value: 'Appear · Peplink · Starlink',
    label: 'High-density ST 2110/SRT media processing paired with bonded 5G, Starlink LEO, and fiber SD-WAN.',
  },
  {
    value: 'ST 2110 to STB',
    label: 'Beagle Fetch GPU mosaic walls, sub-second WebRTC multiviewing, and tenant-locked STB delivery.',
  },
];

export type SolutionCategory = 'all' | 'broadcast' | 'enterprise';

export interface SolutionItem {
  index: string;
  title: string;
  category: Exclude<SolutionCategory, 'all'>;
  categoryLabel: string;
  span: 'span-7' | 'span-5' | 'span-6';
  summary: string;
  highlights: { label: string; detail: string }[];
  specLine: string;
}

export const SOLUTIONS: SolutionItem[] = [
  {
    index: '01',
    title: 'On-Premise Event & Broadcast IP Networking',
    category: 'broadcast',
    categoryLabel: 'Live Broadcast & Venues',
    span: 'span-7',
    summary:
      'Unify stadiums, arenas, parades, esports venues, and music festivals under one rock-solid IP footprint. We build Cisco and Arista core switching, high-density Wi-Fi, and video infrastructures where downtime is never an option.',
    highlights: [
      {
        label: 'Broadcast & Leagues',
        detail: 'Deterministic, ultra-low-latency Arista and Cisco IP pipelines engineered for live video, PTP, and comms.',
      },
      {
        label: 'Production Crews',
        detail: 'Interconnected intercom, camera return, and local media routing across compounds.',
      },
      {
        label: 'Vendors & Operations',
        detail: 'Strictly segmented VLANs and secure high-density Wi-Fi for commerce and staff.',
      },
    ],
    specLine: 'Cisco & Arista 10G/100GbE Switching · High-Density Wi-Fi · PTPv2 & Multicast · 24/7 NOC',
  },
  {
    index: '02',
    title: 'Production Studio Remote Operations (REMI)',
    category: 'broadcast',
    categoryLabel: 'Remote Production',
    span: 'span-5',
    summary:
      'Bring the production truck to centralized operators anywhere in the world. Our REMI topologies connect venue hardware to remote control hubs with zero perceived lag, reducing travel footprints while scaling live output.',
    highlights: [
      {
        label: 'Remote EVS & Replay',
        detail: 'Frame-accurate control of venue replay servers and switchers across hundreds of miles.',
      },
      {
        label: 'Collaborative Editing',
        detail: 'High-throughput access to local venue storage arrays from home studios.',
      },
      {
        label: 'Multi-Venue Scaling',
        detail: 'Operate NASCAR, NFL, MLB, and tournament feeds concurrently from one hub.',
      },
    ],
    specLine: 'Appear JPEG XS / HEVC · Cisco & Arista Core · Dual-Path Fiber & SRT',
  },
  {
    index: '03',
    title: 'Beagle Fly: Wire-Free Broadcast Backhaul',
    category: 'broadcast',
    categoryLabel: 'Mobile & Off-Grid',
    span: 'span-6',
    summary:
      'Go completely untethered from venue power grids and physical fiber drops. Available as a fully outfitted mobile Van or compact ruggedized Fly-pack combining Starlink LEO terminals with Peplink SpeedFusion multi-WAN bonding.',
    highlights: [
      {
        label: 'Starlink + Cellular Bonding',
        detail: 'Simultaneously bonds Starlink Flat High Performance/Enterprise LEO, multi-carrier 5G/LTE, private CBRS, and long-range wireless.',
      },
      {
        label: 'Rapid Field Staging',
        detail: 'Engineered for remote beauty cameras, golf & motorsport course feeds, parades, and disaster coverage.',
      },
    ],
    specLine: 'Peplink SpeedFusion · Starlink Enterprise LEO + 5G/LTE + CBRS · Mobile Van or Fly-Pack',
  },
  {
    index: '04',
    title: 'Enterprise Networking & Disaster Recovery',
    category: 'enterprise',
    categoryLabel: 'Corporate Infrastructure',
    span: 'span-6',
    summary:
      'Permanent network architecture built with broadcast-grade resilience. From corporate headquarters and media facilities to multi-site WAN migrations, we design, fortify, optimize, and defend mission-critical networks.',
    highlights: [
      {
        label: 'Strategy & Architecture',
        detail: 'Cisco and Arista campus/data center switching, zero-trust segmentation, firewall hardening, and multi-site Peplink SD-WAN.',
      },
      {
        label: 'Business Continuity',
        detail: 'Automated Starlink and cellular WAN failover with disaster recovery planning backed by 24/7 monitoring.',
      },
    ],
    specLine: 'Cisco · Arista · Peplink SD-WAN · Starlink Failover · HPE · Fortinet · 24/7 Telemetry',
  },
];

export interface EcosystemTopology {
  id: 'appear' | 'peplink-starlink' | 'cisco-arista' | 'unified';
  tabLabel: string;
  title: string;
  subtitle: string;
  nodes: { stage: string; role: string; tech: string }[];
  outcome: string;
}

export const ECOSYSTEM_TOPOLOGIES: EcosystemTopology[] = [
  {
    id: 'appear',
    tabLabel: 'Appear Media',
    title: 'High-Density Broadcast Contribution & ST 2110 Core',
    subtitle: 'Modular Appear X10 and X20 chassis engineered for ultra-low-latency sports and REMI transport.',
    nodes: [
      { stage: 'Venue Ingest', role: 'SDI / 12G-SDI & ST 2110', tech: 'Appear X10/X20 modular cards with PTP sync' },
      { stage: 'Compression & Transport', role: 'JPEG XS · AVC · HEVC', tech: 'SRT, RIST, Zixi & ST 2022-7 hitless protection' },
      { stage: 'Hub Hand-Off', role: 'Centralized REMI & MCR', tech: 'Direct ST 2110 handoff into Arista fabrics & Beagle Fetch' },
    ],
    outcome: 'Sub-frame contribution quality with deterministic failover across dual diverse fiber or IP paths.',
  },
  {
    id: 'peplink-starlink',
    tabLabel: 'Peplink & Starlink',
    title: 'Unbreakable Multi-WAN Bonding with Starlink LEO & 5G',
    subtitle: 'Peplink Balance, MBX, and MAX Transit routers bonding Starlink Enterprise/High-Performance dishes with 5G and fiber.',
    nodes: [
      { stage: 'Diverse Links', role: 'Starlink LEO + 5G + Fiber', tech: 'Dual Starlink terminals + multi-carrier 5G/LTE + venue Ethernet' },
      { stage: 'SpeedFusion Tunnel', role: 'Bonding & WAN Smoothing', tech: 'Packet-level duplication & sub-second Hot Failover' },
      { stage: 'Cloud & Hub Core', role: 'FusionHub Aggregator', tech: 'Clean static IP delivery to production trucks & corporate VLANs' },
    ],
    outcome: 'Zero dropped packets during satellite handoffs or carrier congestion—protecting live SRT, comms, and VoIP.',
  },
  {
    id: 'cisco-arista',
    tabLabel: 'Cisco & Arista Core',
    title: 'CCIE-Engineered Broadcast Media Fabrics & Enterprise Routing',
    subtitle: 'Deterministic 100G/400GbE spine-leaf switching, BGP/MPLS edge routing, and PTP-synchronized multicast cores.',
    nodes: [
      { stage: 'Edge & Routing', role: 'Cisco Service Provider Core', tech: 'Dual-homed BGP, MPLS, NAT/firewall hardening & QoS policies' },
      { stage: 'Media Fabric', role: 'Arista 100G/400GbE Spine-Leaf', tech: 'Non-blocking ST 2110 multicast with PTPv2 boundary clocking' },
      { stage: 'Automation & NOC', role: '24/7 Telemetry & Failover', tech: 'Real-time flow visibility, EOS/IOS-XE staging & zero-downtime cuts' },
    ],
    outcome: 'Carrier-grade packet determinism built by CCIE #38168 engineers for live television and high-availability enterprises.',
  },
  {
    id: 'unified',
    tabLabel: 'Unified Stack',
    title: 'Starlink + Peplink + Appear + Cisco/Arista + Beagle Fetch',
    subtitle: 'Every link from the stadium sidelines to executive confidence monitors engineered and monitored by one Beagle team.',
    nodes: [
      { stage: 'Field & Venue Edge', role: 'Starlink + Peplink + Appear', tech: 'Beagle Fly bonded Starlink/5G carrying encrypted Appear SRT feeds' },
      { stage: 'Switching & Core', role: 'Cisco & Arista + Fetch', tech: '100GbE ST 2110 media fabric feeding multi-GPU Beagle Fetch' },
      { stage: 'Every Screen', role: 'WebRTC · STBs · Relays', tech: 'Sub-second remote multiviewers & MAC-locked MAG/Formuler TVs' },
    ],
    outcome: 'Replaces fragmented single-purpose appliances with one cohesive, 24/7-monitored IP broadcast pipeline.',
  },
];

export const HARDWARE_ALLIANCES = [
  { name: 'Cisco', role: 'Registered Partner · CCIE Service Provider Core & Campus' },
  { name: 'Peplink', role: 'Registered Partner · SpeedFusion SD-WAN & Cellular/LEO Bonding' },
  { name: 'Appear', role: 'X-Platform Media Processing & ST 2110' },
  { name: 'Arista', role: 'Low-Latency 100GbE Broadcast & Cloud Switching' },
  { name: 'Starlink', role: 'Enterprise & Flat High-Performance LEO Uplink' },
  { name: 'Haivision', role: 'SRT Low-Latency Video Contribution' },
  { name: 'Fortinet', role: 'Next-Gen Security & Perimeter Firewalls' },
  { name: 'HPE', role: 'Enterprise Compute & Edge Networking' },
  { name: 'Cradlepoint', role: '5G Wireless WAN & Cellular Failover' },
  { name: 'Brivo · Samsung · Logitech', role: 'Access Control, Pro Displays & Studio Comms' },
];

export interface FetchSignalStage {
  id: 'ingest' | 'core' | 'delivery';
  label: string;
  shortTitle: string;
  summary: string;
  protocols: string[];
  hardwareNote: string;
}

export const FETCH_SIGNAL_STAGES: FetchSignalStage[] = [
  {
    id: 'ingest',
    label: 'Broadcast IP Ingest',
    shortTitle: 'ST 2110 · SRT · Multicast',
    summary:
      'Connects directly to studio IP cores, Appear X-Platform encoders, and remote Peplink-backed contribution units without external format converters. Auto-detects ConnectX NICs, PTP timing, and NMOS IS-04/IS-05 senders.',
    protocols: [
      'SMPTE ST 2110-20 / -30 (NVIDIA Rivermax GPUDirect & CUDA RTP)',
      'NMOS IS-04 / IS-05 registry & node discovery with automatic SDP parsing',
      'SRT Caller & Listener with AES-128/256 encryption, StreamID auth & auto port pooling',
      'NIC-bound UDP Multicast bulk import & HTTP MPEG-TS ingest',
    ],
    hardwareNote: 'Auto-detects Mellanox/NVIDIA ConnectX NICs and PTP grandmaster timing on Linux bare-metal or Proxmox.',
  },
  {
    id: 'core',
    label: 'Multi-GPU Core & Mosaic Engine',
    shortTitle: 'NVENC · 49-Up Mosaic · HA',
    summary:
      'Consolidates hardware-accelerated transcoding, live 49-source mosaic wall compositing, multi-tenant namespaces, and multi-node high-availability mirroring inside one Linux-native software stack.',
    protocols: [
      'Multi-GPU NVIDIA NVENC/CUDA with real-time per-tenant encoder & VRAM telemetry',
      'Intel Quick Sync (QSV), Linux VA-API, and CPU x264 automatic fallback',
      'Up to 49-up uniform & hero mosaic walls with UMD, PGM/PVW tally, live audio meters & clock',
      'On-demand worker scheduling keeps standby feeds at near-zero GPU/CPU utilization',
    ],
    hardwareNote: 'Supports Primary-Only, Auto-Failover, Active-Active relays, and dual-direct peer preemption.',
  },
  {
    id: 'delivery',
    label: 'Multi-Endpoint Delivery',
    shortTitle: 'WebRTC · STB Portal · Relays',
    summary:
      'Simultaneously serves sub-second browser multiviewers for remote directors, outbound broadcast relays, ST 2110 mosaic returns, and turn-key Stalker/Ministra Set-Top Box portals behind facility TVs.',
    protocols: [
      'Sub-second WebRTC (WHEP) browser multiviewer (1×1, 2×2, 3×3) with automatic low-latency HLS failover',
      'Turn-key Stalker / Ministra STB portal (/c/ & /portal.php) for Infomir MAG 200–540, Formuler, TiviMate & Smart TVs',
      'Per-MAC tenant locking, IR 0–9 channel zapping & automatic H.264 8-bit 4:2:0 / AAC-LC compatibility transcode',
      'Outbound SRT Caller/Listener, RTMP, UDP Multicast, and ST 2110 / RTP mosaic outputs',
    ],
    hardwareNote: 'Signed HMAC stream tokens and 4-tier RBAC (Global Admin, Tenant Admin, Group Viewer, Single Viewer).',
  },
];

export interface FetchCapability {
  index: string;
  title: string;
  headline: string;
  description: string;
  bullets: { lead: string; text: string }[];
  meta: string;
  span: 'lg:col-span-7' | 'lg:col-span-5' | 'lg:col-span-6' | 'lg:col-span-12';
}

export const FETCH_CAPABILITIES: FetchCapability[] = [
  {
    index: '01',
    title: 'Broadcast IP Ingest',
    headline: 'Uncompressed SMPTE ST 2110, NMOS & Encrypted SRT',
    description:
      'Connect directly to studio IP cores and remote contribution encoders without external format converters. Beagle detects available ConnectX NICs, PTP timing, and NMOS senders automatically.',
    bullets: [
      {
        lead: 'SMPTE ST 2110',
        text: '1080p and 720p 4:2:2/4:2:0 uncompressed video and PCM audio via NVIDIA Rivermax GPUDirect or CUDA RTP.',
      },
      {
        lead: 'NMOS IS-04 / IS-05',
        text: 'Query registries or nodes directly to discover active video/audio senders and SDP manifests.',
      },
      {
        lead: 'SRT & Multicast',
        text: 'Dedicated SRT Listeners and Callers with AES encryption, StreamID keys, auto port pooling, and bulk UDP Multicast import.',
      },
      {
        lead: 'Multi-Track Audio Routing',
        text: 'Inspect embedded PIDs and route discrete stereo, multi-track Opus, AAC, or passthrough audio per feed.',
      },
    ],
    meta: 'ST 2110-20 / -30 · NMOS IS-04 / IS-05 · SRT AES-128/256 · UDP Multicast · HTTP MPEG-TS',
    span: 'lg:col-span-7',
  },
  {
    index: '02',
    title: 'Set-Top Box Distribution',
    headline: 'Turn-Key Stalker / Ministra STB Portal',
    description:
      'Deliver live channels straight to televisions using legacy or modern set-top boxes—no custom client apps or desktop PCs behind displays.',
    bullets: [
      {
        lead: 'Broad Hardware Support',
        text: 'Infomir MAG (200/250/254/524/540), Formuler MYTVOnline, Android/Google TV (TiviMate, STBemu, OTT Navigator), and Smart TV browsers.',
      },
      {
        lead: 'Per-MAC Tenant Locking',
        text: 'Pre-register or auto-discover MACs and assign each box to a single tenant with server-enforced API and stream isolation.',
      },
      {
        lead: 'Smart Codec Compatibility',
        text: 'Zero-CPU H.264/AAC passthrough when compatible, or automatic 8-bit 4:2:0 transcoding for 4:2:2, 10-bit, and HEVC feeds.',
      },
    ],
    meta: 'HTTP MPEG-TS Fan-Out · HLS · IR Remote 0–9 Zapping · Per-MAC Access Control',
    span: 'lg:col-span-5',
  },
  {
    index: '03',
    title: 'GPU Mosaic & Processing',
    headline: 'Multi-GPU Hardware Offload & 49-Up Mosaic Walls',
    description:
      'Schedule encoding across NVIDIA NVENC/CUDA, Intel Quick Sync, and Linux VA-API GPUs with real-time per-tenant encoder and VRAM telemetry.',
    bullets: [
      {
        lead: 'Broadcast Mosaic Walls',
        text: 'Uniform or hero grids up to 49 sources combining ST 2110 and live channels with UMD, PGM/PVW tally, meters, and clocks.',
      },
      {
        lead: 'ST 2110 & Browser Output',
        text: 'Output finished mosaic walls back onto the ST 2110 / RTP network and simultaneously stream to web multiviewers.',
      },
      {
        lead: 'On-Demand Workers',
        text: 'Keep standby sources at near-zero CPU/GPU until a viewer, relay, mosaic, or STB tunes in.',
      },
    ],
    meta: 'NVIDIA NVENC / CUDA · Intel QSV · VA-API · Per-Tenant GPU Telemetry',
    span: 'lg:col-span-6',
  },
  {
    index: '04',
    title: 'Remote Browser Monitoring',
    headline: 'Sub-Second WebRTC Multiviewer & Live QoE',
    description:
      'Give engineers, directors, and remote clients zero-plugin browser monitoring with customizable layouts and live transport diagnostics.',
    bullets: [
      {
        lead: 'Configurable Grids',
        text: '1×1, 2×2, and 3×3 personal or group-shared layouts with instant solo view and left/right/stereo audio monitoring.',
      },
      {
        lead: 'WHEP + HLS Failover',
        text: 'Sub-second WebRTC delivery with automatic HLS fallback for locked-down corporate networks and mobile devices.',
      },
      {
        lead: 'End-to-End Health',
        text: 'Track ingest RTT, jitter, SRT retransmissions, CC errors, and per-client dropped frames from one console.',
      },
    ],
    meta: 'WebRTC (WHEP) · Low-Latency HLS · Live Audio Meters · Client Health Console',
    span: 'lg:col-span-6',
  },
  {
    index: '05',
    title: 'Multi-Tenancy, Output Relays & High Availability',
    headline: 'Engineered for Multi-Client Broadcast Operations & 24/7 Uptime',
    description:
      'Host independent networks, leagues, or production clients on shared hardware with automated node redundancy and outbound signal distribution.',
    bullets: [
      {
        lead: 'Strict Multi-Tenant Namespaces',
        text: 'Isolate streams, layouts, ingest keys, users, and STB lineups per tenant with Global Admin, Tenant Admin, Group Viewer, and Single-Channel Viewer roles.',
      },
      {
        lead: 'Outbound Broadcast Relays',
        text: 'Bounce any ingested stream to SRT Caller, SRT Listener, RTMP, or UDP Multicast targets with primary-only, auto-failover, or active-active HA modes.',
      },
      {
        lead: 'Multi-Node HA Mirroring',
        text: 'Continuously sync tenants, channels, layouts, and streams across primary and standby gateways with RTT-calibrated SRT latency.',
      },
      {
        lead: 'Dual-Direct Preemption',
        text: 'Automatically pull fallback feeds from a peer node on primary signal loss and seamlessly preempt back when direct contribution returns.',
      },
    ],
    meta: 'Automated HA Sync · Dual-Direct Failover · SRT / RTMP / UDP Output Relays · Role-Based Access',
    span: 'lg:col-span-12',
  },
];

export const FETCH_USE_CASES = [
  {
    domain: 'Sports & Live Events',
    title: 'Live REMI & Remote Production',
    description:
      'Ingest ST 2110 or SRT camera and program returns from venues, monitor sub-second in remote browser multiviewers, and feed clean return channels to producers or talent on inexpensive TV set-top boxes.',
  },
  {
    domain: 'Network & MCR Operations',
    title: 'Master Control & Transmission Monitoring',
    description:
      'Unify UDP multicast, SRT, and ST 2110 feeds into GPU-composited mosaic walls while tracking SRT retransmissions, continuity-counter errors, and client decode health in real time.',
  },
  {
    domain: 'Service Providers & Facilities',
    title: 'Multi-Client Broadcast Hosting',
    description:
      'Onboard multiple broadcast clients onto a single cluster—each with private multiviewer accounts, dedicated ingest credentials, per-tenant GPU visibility, and MAC-locked STB channel lists.',
  },
  {
    domain: 'Corporate & Studio Campuses',
    title: 'Executive & Facility Confidence Monitors',
    description:
      'Mount affordable Infomir MAG, Formuler, or Android TV STBs behind wall displays—remote channel-numbered, zero-training for viewers, and centrally locked to the right tenant by MAC address.',
  },
];

export const FETCH_SPEC_TABLE = [
  {
    subsystem: 'Video & IP Ingest',
    details:
      'SMPTE ST 2110 (NVIDIA Rivermax GPUDirect / CUDA RTP), SRT Caller & Listener (AES-128/256, StreamID auth, auto port pool), UDP Multicast (NIC-bound, bulk import), HTTP MPEG-TS',
  },
  {
    subsystem: 'Discovery & Control',
    details:
      'NMOS IS-04 / IS-05 query & node discovery, automatic SDP parsing, REST Admin API, multi-node HA synchronization',
  },
  {
    subsystem: 'Hardware Acceleration',
    details:
      'Multi-GPU NVIDIA NVENC / CUDA (with per-tenant encoder & VRAM telemetry), Intel Quick Sync (QSV), Linux VA-API, and CPU x264 fallback',
  },
  {
    subsystem: 'Mosaic Multiviewer',
    details:
      'Uniform & hero layouts up to 49 sources (ST 2110 and live channels), UMD labels, PGM/PVW tally, live audio meters, clock overlay, ST 2110 / RTP & WebRTC output',
  },
  {
    subsystem: 'Browser Playback',
    details:
      'Sub-second WebRTC (WHEP) with automatic low-latency HLS fallback; 1×1, 2×2, 3×3 layouts; channel audio routing (Stereo / Left / Right)',
  },
  {
    subsystem: 'Set-Top Box (STB) Portal',
    details:
      'Stalker / Ministra middleware (/c/ & /portal.php); Infomir MAG (200–540), Formuler MYTVOnline, TiviMate, STBemu, OTT Navigator, Smart TVs; shared HTTP MPEG-TS & HLS delivery with automatic H.264 8-bit 4:2:0 / AAC-LC fallback',
  },
  {
    subsystem: 'Outbound Relays & HA',
    details:
      'SRT Caller, SRT Listener, RTMP, and UDP Multicast relays with Primary-Only, Auto-Failover, and Active-Active HA modes; peer mirroring with dual-direct preemption',
  },
  {
    subsystem: 'Tenancy & Security',
    details:
      'Multi-tenant stream namespaces, RBAC (admin, tenant_admin, viewer, single_viewer), per-MAC STB tenant locking & blocking, signed HMAC stream tokens',
  },
];

export interface EmmyHonor {
  year: string;
  outcome: 'winner' | 'nominee';
  distinction: string;
  event: string;
  category: string;
  detail: string;
}

export const EMMY_HONORS: EmmyHonor[] = [
  {
    year: '2026',
    outcome: 'winner',
    distinction: 'Sports Emmy Winner',
    event: 'MLB World Series — Blue Jays vs. Dodgers',
    category: '47th Sports Emmys · Technical Team: Sports Event · FOX / FS1',
    detail:
      'Won the Outstanding Technical Team: Sports Event Emmy for live broadcast network engineering across the 121st World Series.',
  },
  {
    year: '2026',
    outcome: 'nominee',
    distinction: 'Sports Emmy Nominee',
    event: 'Super Bowl LX',
    category: '47th Sports Emmys · Technical Team: Sports Event · NBC / Peacock',
    detail:
      'Nominated for mission-critical live broadcast technical engineering supporting Super Bowl LX.',
  },
  {
    year: '2021',
    outcome: 'nominee',
    distinction: 'Sports Emmy Nominee',
    event: 'MLB at Field of Dreams',
    category: '43rd Sports Emmys · Technical Team · FOX',
    detail:
      'Recognized for custom off-grid live broadcast IP connectivity at a temporary ballpark built in an Iowa cornfield.',
  },
  {
    year: '2020',
    outcome: 'nominee',
    distinction: 'Sports Emmy Nominee',
    event: 'MLB Postseason',
    category: '42nd Sports Emmys · Broadcast Operations · FOX / FS1',
    detail:
      'Honored for resilient multi-venue remote and bubble IP broadcast infrastructure throughout the 2020 MLB Postseason.',
  },
  {
    year: '2019',
    outcome: 'winner',
    distinction: 'Sports Emmy Winner',
    event: 'FIFA Women’s World Cup',
    category: '41st Sports Emmys · Technical Team: Studio · FOX',
    detail:
      'Awarded the Outstanding Technical Team Studio Emmy for mission-critical international broadcast network architecture.',
  },
  {
    year: '2019',
    outcome: 'nominee',
    distinction: 'Sports Emmy Nominee',
    event: 'Super Bowl LIII',
    category: 'Sports Emmys · Technical Team',
    detail:
      'Engineered ultra-resilient high-density broadcast networking for the largest live television audience of the year.',
  },
  {
    year: '2018',
    outcome: 'nominee',
    distinction: 'Sports Emmy Nominee',
    event: 'FIFA World Cup',
    category: '40th Sports Emmys · Technical Team · FOX',
    detail:
      'Delivered international broadcast IP transport and technical engineering across multi-venue tournament operations.',
  },
  {
    year: '2017',
    outcome: 'nominee',
    distinction: 'Sports Emmy Nominee',
    event: 'Super Bowl LI',
    category: '38th Sports Emmys · Broadcast Engineering · FOX',
    detail:
      'Nominated as part of FOX Sports’ live championship technical broadcast team for Super Bowl LI.',
  },
];
