import type { SVGProps } from "react";

const WORDMARK_PATH =
  "M217.24 198H201.368V104.432H217.24L247.448 178.928L277.656 104.432H293.784V198H277.912V169.2C277.912 150.384 277.912 144.88 278.808 138.224L255 198H239.896L216.216 138.352C217.112 143.984 217.24 152.816 217.24 164.464V198ZM348.797 104.432V198H332.413V104.432H348.797ZM428.418 118.256C409.858 118.256 399.234 131.696 399.234 151.92C399.234 172.784 411.266 184.176 428.546 184.176C444.802 184.176 454.658 175.216 454.658 160.24V159.856H426.37V145.392H469.89V198H456.066L455.042 187.248C449.922 194.416 439.298 199.408 426.626 199.408C400.386 199.408 382.082 180.336 382.082 151.536C382.082 123.12 400.642 102.896 428.802 102.896C450.178 102.896 466.69 115.312 469.378 134.384H452.098C449.154 123.376 439.682 118.256 428.418 118.256ZM521.631 198H505.503V104.432H521.759L565.663 170.736V104.432H581.791V198H565.663L521.631 131.696V198ZM705.799 151.152C705.799 179.568 687.111 199.536 660.231 199.536C633.479 199.536 615.047 179.696 615.047 151.152C615.047 122.736 633.607 102.768 660.359 102.768C687.111 102.768 705.799 122.608 705.799 151.152ZM688.519 151.152C688.519 131.184 677.511 118.512 660.359 118.512C643.207 118.512 632.199 131.184 632.199 151.152C632.199 171.12 643.207 183.792 660.359 183.792C677.511 183.792 688.519 170.864 688.519 151.152ZM755.096 198H738.968V104.432H755.224L799.128 170.736V104.432H815.256V198H799.128L755.096 131.696V198ZM867.712 104.432V198H851.328V104.432H867.712ZM916.997 198H899.973L933.765 104.432H950.533L984.325 198H967.045L959.493 176.368H924.549L916.997 198ZM940.037 132.336L929.413 162.544H954.757L944.005 132.336C943.237 129.904 942.341 127.088 942.085 125.168C941.701 126.96 940.933 129.776 940.037 132.336Z";

const MONOGRAM_PATH =
  "M187.48 356H155.736V168.864H187.48L247.896 317.856L308.312 168.864H340.568V356H308.824V298.4C308.824 260.768 308.824 249.76 310.616 236.448L263 356H232.792L185.432 236.704C187.224 247.968 187.48 265.632 187.48 288.928V356Z";

type BrandMarkProps = {
  className?: string;
  title?: string;
} & Omit<SVGProps<SVGSVGElement>, "viewBox" | "children">;

/**
 * The wordmark is outlined, not live text, so it never reflows while the font
 * loads. The viewBox is cropped to the ink bounds of the original 1200x300 art.
 */
export function MignoniaLogo({ className, title, ...props }: BrandMarkProps) {
  return (
    <svg
      viewBox="197 98 792 106"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d={WORDMARK_PATH} fill="currentColor" />
    </svg>
  );
}

/**
 * Rounded-square monogram. Uses the same M outline as the favicon.
 */
export function MignoniaIcon({ className, title, ...props }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <rect width="512" height="512" rx="112" fill="var(--icon-bg)" />
      <path d={MONOGRAM_PATH} fill="var(--icon-fg)" />
    </svg>
  );
}

/**
 * Bare monogram glyph for decorative use. Cropped to the ink bounds of the M.
 */
export function MignoniaGlyph({ className, title, ...props }: BrandMarkProps) {
  return (
    <svg
      viewBox="148 160 200 204"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d={MONOGRAM_PATH} fill="currentColor" />
    </svg>
  );
}
