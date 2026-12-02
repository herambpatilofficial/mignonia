import { MignoniaIcon, MignoniaLogo } from "@/components/BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/mignonia" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/mignonia" },
  { label: "X", href: "https://x.com/mignonia" },
];

export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="shell py-8 md:py-9">
        <div className="grid items-center gap-6 md:grid-cols-[auto_1fr_auto]">
          <a
            href="#top"
            className="logo-link w-fit gap-2.5"
            aria-label="Mignonia — back to top"
          >
            <MignoniaIcon className="h-[18px] w-[18px]" />
            <MignoniaLogo className="h-[10px] w-auto" />
          </a>

          <p className="order-3 text-[0.6875rem] leading-[1.5] text-body md:order-none md:text-center">
            © 2026 Mignonia. All rights reserved.
          </p>

          <div className="order-2 flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-3 md:order-none md:w-auto md:justify-self-end">
            <nav aria-label="Social links" className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer-link"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="hidden h-4 w-px bg-hairline sm:block" aria-hidden="true" />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
