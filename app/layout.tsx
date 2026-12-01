import type { Metadata, Viewport } from "next";
import { GeistMono, GeistSans, newsreader } from "./fonts";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const description = `${site.positioning} ${site.supporting} Design student at NIFT Mumbai working across digital products, UX research, interaction design and systems thinking.`;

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
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${newsreader.variable} ${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        {/* Without JavaScript, reveal animations never run — keep all content visible. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="text-micro sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
