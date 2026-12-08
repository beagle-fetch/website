import { useState, type FormEvent } from 'react';
import { Check, Mail, Phone } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  organization: string;
  workflow: string;
  notes: string;
}

const WORKFLOW_OPTIONS = [
  'Live Event & Broadcast IP Networking',
  'Appear X-Platform Media Processing & ST 2110',
  'Peplink SpeedFusion & Starlink LEO Backhaul',
  'Cisco & Arista Core Switching / Media Fabric',
  'Beagle Fetch (ST 2110-to-STB & Mosaic Demo)',
  'Enterprise Networking & Disaster Recovery',
  'Hardware Rentals, Sales & In-House Staging',
];

export function ContactSection() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    organization: '',
    workflow: WORKFLOW_OPTIONS[0],
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const mailtoHref = (() => {
    const subject = encodeURIComponent(`Beagle Networks Inquiry — ${form.workflow}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name.trim()}`,
        `Work Email: ${form.email.trim()}`,
        `Organization: ${form.organization.trim() || 'Not specified'}`,
        `Primary Workflow: ${form.workflow}`,
        `Deployment Notes: ${form.notes.trim() || 'None provided'}`,
      ].join('\n')
    );
    return `mailto:rwerber@beaglenetworks.com?cc=sales@beaglenetworks.net&subject=${subject}&body=${body}`;
  })();

  return (
    <section id="contact" className="no-print border-b border-[#272936] bg-[#060608] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Engineering Leadership Desk (from whybeagle.com & brochure.html) */}
          <div className="lg:col-span-5">
            <p className="mb-2 text-[13px] font-medium text-[#7c7f92]">
              Engineering Leadership Desk
            </p>
            <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold leading-[1.14] tracking-[-0.025em] text-white">
              Engineer Your Next Production or Network Upgrade
            </h2>
            <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.65] text-[#b4b6c4]">
              Connect directly with our engineering leadership to plan a zero-downtime event
              topology, stage Appear and Peplink hardware, or walk through Beagle Fetch running live
              from ST 2110 ingest to tenant-locked set-top boxes.
            </p>

            {/* Direct Leadership Card */}
            <div className="mt-8 rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-6">
              <p className="font-display text-lg font-bold text-white">Ryan Werber</p>
              <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-[#b4b6c4]">
                <span>President</span>
                <span aria-hidden="true" className="text-[#7c7f92]">·</span>
                <span className="font-mono text-xs text-white tabular-nums">CCIE #38168</span>
              </p>

              <div className="mt-5 grid gap-3 border-t border-[#272936] pt-4 text-sm">
                <a
                  href="mailto:rwerber@beaglenetworks.com"
                  className="inline-flex items-center gap-2.5 text-[#b4b6c4] transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#e50914] shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[13px]">rwerber@beaglenetworks.com</span>
                </a>
                <a
                  href="tel:6175058245"
                  className="inline-flex items-center gap-2.5 text-[#b4b6c4] transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#e50914] shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[13px] tabular-nums">617-505-8245</span>
                </a>
              </div>

              <div className="mt-5 border-t border-[#272936] pt-4 text-xs text-[#7c7f92]">
                Beagle Fetch &amp; general engineering sales:{' '}
                <a
                  href="mailto:sales@beaglenetworks.net"
                  className="font-mono text-[#b4b6c4] underline decoration-[#3b3e52] underline-offset-4 transition-colors hover:text-white hover:decoration-[#e50914]"
                >
                  sales@beaglenetworks.net
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Interactive Deployment Planner Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[4px] border border-[#272936] bg-[#0b0b0e] p-7 lg:p-8">
              {submitted ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#272936] bg-[#14151c] text-[#4ade80]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    Engineering Brief Prepared
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#b4b6c4]">
                    Your deployment request for <strong className="text-white">{form.workflow}</strong>{' '}
                    is ready. Launch your mail client below to dispatch it directly to Ryan Werber
                    and the Beagle Networks engineering desk, or edit your requirements.
                  </p>

                  <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-[#272936] py-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#7c7f92]">Contact</dt>
                      <dd className="mt-0.5 font-medium text-white">{form.name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#7c7f92]">Work Email</dt>
                      <dd className="mt-0.5 font-mono text-xs text-white">{form.email}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#7c7f92]">Organization</dt>
                      <dd className="mt-0.5 text-[#b4b6c4]">
                        {form.organization.trim() || 'Not specified'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#7c7f92]">Primary Workflow</dt>
                      <dd className="mt-0.5 text-[#b4b6c4]">{form.workflow}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-[2px] bg-[#e50914] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#c80812] whitespace-nowrap shrink-0"
                    >
                      Send via Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-[2px] border border-[#3b3e52] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white hover:bg-[#14151c] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Edit Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="grid gap-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-[13px] font-medium text-[#b4b6c4]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Alex Rivera"
                        className="w-full rounded-[2px] border border-[#272936] bg-black px-3.5 py-2.5 text-sm text-white placeholder-[#7c7f92] transition-colors focus:border-[#b4b6c4] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-[13px] font-medium text-[#b4b6c4]"
                      >
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="alex@network.tv"
                        className="w-full rounded-[2px] border border-[#272936] bg-black px-3.5 py-2.5 text-sm text-white placeholder-[#7c7f92] transition-colors focus:border-[#b4b6c4] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="mb-1.5 block text-[13px] font-medium text-[#b4b6c4]"
                      >
                        Organization
                      </label>
                      <input
                        id="contact-org"
                        name="organization"
                        type="text"
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        placeholder="Broadcast Operations / Enterprise IT"
                        className="w-full rounded-[2px] border border-[#272936] bg-black px-3.5 py-2.5 text-sm text-white placeholder-[#7c7f92] transition-colors focus:border-[#b4b6c4] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-workflow"
                        className="mb-1.5 block text-[13px] font-medium text-[#b4b6c4]"
                      >
                        Primary Focus
                      </label>
                      <select
                        id="contact-workflow"
                        name="workflow"
                        value={form.workflow}
                        onChange={(e) => setForm({ ...form, workflow: e.target.value })}
                        className="w-full rounded-[2px] border border-[#272936] bg-black px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#b4b6c4] focus:outline-none"
                      >
                        {WORKFLOW_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="mb-1.5 block text-[13px] font-medium text-[#b4b6c4]"
                    >
                      Topology, Channel Count &amp; Dates (optional)
                    </label>
                    <textarea
                      id="contact-notes"
                      name="notes"
                      rows={4}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="e.g. Appear X10 contribution over Peplink SpeedFusion 5G/Starlink, or 24 ST 2110/SRT feeds to 15 MAG/Formuler STBs and 3 control rooms"
                      className="w-full resize-y rounded-[2px] border border-[#272936] bg-black px-3.5 py-2.5 text-sm text-white placeholder-[#7c7f92] transition-colors focus:border-[#b4b6c4] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p
                      aria-live="polite"
                      className={`text-[13px] ${error ? 'text-[#f87171]' : 'text-[#7c7f92]'}`}
                    >
                      {error ?? 'Direct routing to Beagle Networks engineering & sales.'}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-[#e50914] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#c80812] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Request Engineering Review
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
