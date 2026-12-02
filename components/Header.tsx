import { MignoniaLogo } from "@/components/BrandMark";

export function Header() {
  return (
    <header className="site-header">
      <div className="shell flex h-20 items-center justify-between gap-4">
        <a href="#top" className="logo-link" aria-label="Mignonia — back to top">
          <MignoniaLogo className="h-[13px] w-auto md:h-[14px]" />
        </a>

        <nav aria-label="Primary" className="flex items-center gap-0.5 sm:gap-1">
          <a href="#domains" className="nav-link">
            Focus
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
          <a
            href="mailto:hello@mignonia.com"
            className="status-pill"
            aria-label="Email Mignonia — research and development, early stage"
          >
            <span className="status-dot" aria-hidden="true" />
            <span>R&amp;D</span>
            <span className="hidden sm:inline" aria-hidden="true">
              · Early Stage
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
