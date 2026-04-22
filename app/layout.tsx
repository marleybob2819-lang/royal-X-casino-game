import type { Metadata, Viewport } from "next";
import { Cinzel, Lato } from "next/font/google";
import "@/styles/globals.css";
import { Navbar }    from "@/components/layout/Navbar";
import { Footer }    from "@/components/layout/Footer";
import { BackToTop } from "@/components/ui/BackToTop";
import { buildMetadata, websiteSchema, organizationSchema } from "@/lib/seo";

const cinzel = Cinzel({
  subsets:  ["latin"],
  weight:   ["400", "600", "700", "900"],
  variable: "--font-cinzel",
  display:  "swap",
});

const lato = Lato({
  subsets:  ["latin"],
  weight:   ["300", "400", "700", "900"],
  variable: "--font-lato",
  display:  "swap",
});

export const viewport: Viewport = {
  width:        "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor:   "#C9A84C",
  colorScheme:  "dark",
};

export const metadata: Metadata = {
  ...buildMetadata({
    title:       "Royal X Casino | Pakistan's No.1 Real Money Game – Play & Win Instantly",
    description: "Royal X Casino is Pakistan's No.1 real money gaming platform. Play Teen Patti, Aviator, Dragon Tiger, Crash & 100+ games. Win real cash via Easypaisa & JazzCash. 1M+ players.",
    keywords:    "Royal X Casino, Royal X Casino APK download, real money game Pakistan, Teen Patti online Pakistan, Aviator game Pakistan, JazzCash game, EasyPaisa game, online casino Pakistan 2026",
    path:        "/",
  }),
  icons: {
    icon:        [{ url: "/images/FAVICON-Royalx-Casino.webp", type: "image/webp" }],
    shortcut:    [{ url: "/images/FAVICON-Royalx-Casino.webp", type: "image/webp" }],
    apple:       [{ url: "/images/FAVICON-Royalx-Casino.webp", type: "image/webp" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PK" dir="ltr" translate="no" className={`${cinzel.variable} ${lato.variable}`} suppressHydrationWarning>
      <head>
        {/* Favicon */}
        <link rel="icon"       href="/images/FAVICON-Royalx-Casino.webp" type="image/webp" />
        <link rel="apple-touch-icon" href="/images/FAVICON-Royalx-Casino.webp" />

        {/* Preload logo — above the fold on every page */}
        <link rel="preload" href="/images/FAVICON-Royalx-Casino.webp" as="image" type="image/webp" />

        {/* PWA / mobile */}
        <meta name="application-name"                content="Royal X Casino" />
        <meta name="apple-mobile-web-app-capable"    content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title"      content="Royal X Casino" />
        <meta name="mobile-web-app-capable"          content="yes" />
        <meta name="format-detection"                content="telephone=no" />

        {/* Global JSON-LD schemas */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {/* Skip to main content — accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-bold"
          style={{ background: "#C9A84C", color: "#06040C" }}
        >
          Skip to main content
        </a>

        <Navbar />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
