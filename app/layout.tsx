import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import NavbarWrapper from "@/components/layout/NavbarWrapper";
import AppWindow from "@/components/layout/AppWindow";
import LazyClientWidgets from "@/components/layout/LazyClientWidgets";
import { Nunito, Cherry_Bomb_One, Pacifico, VT323, Caveat, Press_Start_2P, Chango, Silkscreen } from "next/font/google";

const nunito = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800", "900"], variable: "--font-nunito", display: "swap" });
const cherryBombOne = Cherry_Bomb_One({ subsets: ["latin"], weight: ["400"], variable: "--font-cherry-bomb-one", display: "swap" });
const pacifico = Pacifico({ subsets: ["latin"], weight: ["400"], variable: "--font-pacifico", display: "swap" });
const vt323 = VT323({ subsets: ["latin"], weight: ["400"], variable: "--font-vt323", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-caveat", display: "swap" });
const pressStart2P = Press_Start_2P({ subsets: ["latin"], weight: ["400"], variable: "--font-press-start-2p", display: "swap" });
const chango = Chango({ subsets: ["latin"], weight: ["400"], variable: "--font-chango", display: "swap" });
const silkscreen = Silkscreen({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-silkscreen", display: "swap" });

export const metadata: Metadata = {
  title: "Scrappy — make Y2K scrapbook pages",
  description: "Scrappy is a free digital scrapbook community inspired by the early-2000s internet. Decorate spiral-notebook pages with photos, washi tape, gems and doodles.",
  metadataBase: new URL("https://www.scrappy.fun"),
  openGraph: {
    title: "Scrappy — make Y2K scrapbook pages",
    description: "Decorate spiral-notebook pages with photos, washi tape, gems and doodles. Free, and all yours.",
    type: "website",
    siteName: "Scrappy",
    url: "https://www.scrappy.fun",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scrappy — make Y2K scrapbook pages",
    description: "A free digital scrapbook community inspired by the early-2000s internet.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  other: {
    "google-adsense-account": "ca-pub-1565639314627238",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`h-full ${nunito.variable} ${cherryBombOne.variable} ${pacifico.variable} ${vt323.variable} ${caveat.variable} ${pressStart2P.variable} ${chango.variable} ${silkscreen.variable}`}>
      <head />
      <body className="min-h-full flex flex-col items-center py-4 px-2 relative">
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MXCGJR2W" height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Scrappy",
              "url": "https://www.scrappy.fun",
              "description": "A free digital scrapbook community inspired by the early-2000s internet.",
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://www.scrappy.fun/explore?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <LazyClientWidgets />
        {/* Navbar floats above the AppWindow */}
        <div className="w-full max-w-[960px]" data-site-nav>
          <NavbarWrapper />
        </div>
        <AppWindow>
          {children}
        </AppWindow>
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-MXCGJR2W');`,
          }}
        />
        {/* AdSense — site ownership verified via google-adsense-account meta tag above;
            script can safely load after interaction without breaking verification */}
        <Script
          id="adsense"
          strategy="lazyOnload"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1565639314627238"
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}
