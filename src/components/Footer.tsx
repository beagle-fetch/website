export function Footer() {
  return (
    <footer className="bg-black py-10 text-[13px] text-[#7c7f92]">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <img
            src="/assets/aistudio/beagle-head-mark.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="h-6 w-6 rounded-[2px] object-contain shrink-0"
          />
          <span className="font-display text-sm font-bold text-white">Beagle Networks</span>
          <span aria-hidden="true">·</span>
          <span>Your Network&apos;s Best Friend</span>
          <span aria-hidden="true">·</span>
          <span>© 2026 Beagle Networks</span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href="#solutions" className="transition-colors hover:text-white">
            Solutions
          </a>
          <a href="#ecosystem" className="transition-colors hover:text-white">
            Technology
          </a>
          <a href="#fetch" className="transition-colors hover:text-white">
            Beagle Fetch
          </a>
          <a href="#proof" className="transition-colors hover:text-white">
            Case Studies
          </a>
          <a href="#hardware" className="transition-colors hover:text-white">
            Hardware
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
