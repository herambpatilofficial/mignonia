import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

const satoshi = localFont({
  src: "./fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  style: "normal",
  display: "swap",
  preload: true,
  fallback: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
});

const siteDescription =
  "We build label-efficient, edge-capable AI systems that turn noisy, low-cost sensor data into clinical and physical intelligence across healthcare and robotics.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mignonia.com"),
  title: "Mignonia — Expensive insights from cheap signals",
  description: siteDescription,
  applicationName: "Mignonia",
  authors: [{ name: "Mignonia" }],
  creator: "Mignonia",
  publisher: "Mignonia",
  category: "technology",
  keywords: [
    "applied AI research",
    "representation learning",
    "label-efficient learning",
    "edge AI",
    "embedded perception",
    "point-of-care imaging",
    "biosignals",
    "world models",
    "sensor fusion",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Mignonia",
    locale: "en_GB",
    title: "Mignonia — Expensive insights from cheap signals",
    description: siteDescription,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Mignonia — Extracting expensive insights from cheap signals.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mignonia — Expensive insights from cheap signals",
    description: siteDescription,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  formatDetection: {
    telephone: false,
  },
  appleWebApp: {
    capable: true,
    title: "Mignonia",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAFA",
  colorScheme: "light dark",
};

const themeInitScript = `(function(){try{var t=window.localStorage.getItem("mignonia-theme");if(t==="dark"){document.documentElement.dataset.theme="dark";var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute("content","#0D0D0F");}}}catch(e){}document.documentElement.classList.add("js");})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={satoshi.variable}
      suppressHydrationWarning
    >
      <body className="bg-canvas font-sans text-ink">
        <Script
          id="mignonia-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
