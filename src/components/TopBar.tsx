interface TopBarProps {
  onCustomizeClick: () => void;
}

export function TopBar({ onCustomizeClick }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#EADCE1]/90 bg-[#FCF8F9]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#gift"
          className="font-display text-xl font-semibold tracking-tight text-[#3A262E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E62] rounded-sm"
        >
          Keepsake 2027
        </a>

        <nav
          aria-label="Gift sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#765D67]"
        >
          <a
            href="#surprise"
            className="whitespace-nowrap shrink-0 hover:text-[#3A262E] hover:underline underline-offset-4 decoration-[#C83E62]/50 transition-colors"
          >
            Surprise
          </a>
          <a
            href="#open-when"
            className="whitespace-nowrap shrink-0 hover:text-[#3A262E] hover:underline underline-offset-4 decoration-[#C83E62]/50 transition-colors"
          >
            Mystery Box
          </a>
          <a
            href="#sky"
            className="whitespace-nowrap shrink-0 hover:text-[#3A262E] hover:underline underline-offset-4 decoration-[#C83E62]/50 transition-colors"
          >
            Wish Sky
          </a>
          <a
            href="#letter"
            className="whitespace-nowrap shrink-0 hover:text-[#3A262E] hover:underline underline-offset-4 decoration-[#C83E62]/50 transition-colors"
          >
            Letter
          </a>
        </nav>

        <button
          type="button"
          onClick={onCustomizeClick}
          className="whitespace-nowrap shrink-0 rounded-lg bg-[#C83E62] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#A83050] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E62] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCF8F9] cursor-pointer"
        >
          Customize
        </button>
      </div>
    </header>
  );
}
