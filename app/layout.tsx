import type { Metadata, Viewport } from "next";
import { dmSans, inter, script } from "./fonts";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import { THEME_SCRIPT } from "@/lib/theme-script";
import "./globals.css";

const description = `${site.supporting} Design student at NIFT Mumbai working across digital products, UX research, interaction design and systems thinking.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: `${site.name} — ${site.descriptor}`,
    template: `%s · ${site.name}`,
  },
  description,
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} — ${site.descriptor}`,
    description,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/covers/khaniz.jpg", width: 1728, height: 1117, alt: "Khaniz — The Invisible Logistics of Mining" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0e0e" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${dmSans.variable} ${inter.variable} ${script.variable}`}
    >
      <head>
        {/* Applies the saved/system theme before first paint to avoid a flash. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
