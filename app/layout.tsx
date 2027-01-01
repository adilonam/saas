import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Script from "next/script";
import { Providers } from "components/Providers";

import "styles/globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.eprod.io'),
  title: {
    default: "eProd – Free Online Productivity Tools (No Sign-Up)",
    template: "%s | eProd",
  },
  description:
    "eProd (eprod.io) — free online productivity tools: PDF tools, calculators, AI generators, converters, and developer utilities. Fully free—no sign-up and no subscription.",
  keywords: [
    "eprod",
    "eprod.io",
    "eProd",
    "e-prod",
    "e prod",
    "online tools",
    "free calculator",
    "pdf tools",
    "productivity tools",
    "online converter",
    "ai tools",
    "free utilities",
  ],
  authors: [{ name: "eprod" }],
  creator: "eprod",
  publisher: "eprod",
  alternates: {
    // Homepage self-canonical lives on app/page.tsx so tool routes do not
    // inherit https://www.eprod.io as their canonical URL.
    types: {
      "application/rss+xml": "https://www.eprod.io/blog/rss.xml",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "eprod",
    title: "eProd – Free Online Productivity Tools (No Sign-Up)",
    description:
      "Free online productivity tools from eprod.io: PDFs, calculators, AI generators, converters, and developer utilities. No sign-up and no subscription.",
  },
  twitter: {
    card: "summary",
    title: "eProd – Free Online Productivity Tools (No Sign-Up)",
    description:
      "Free online productivity tools from eprod.io: PDFs, calculators, AI generators, and more. No sign-up required.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "";
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";
  const tiktokPixelId = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID || "";

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/images/logo/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/images/logo/apple-touch-icon.png" />
        <link rel="manifest" href="/images/logo/site.webmanifest" />
        {/* Google Tag Manager */}
        {gtmId && (
          <Script
            id="google-tag-manager"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`,
            }}
          />
        )}
        {/* Meta Pixel */}
        {metaPixelId && (
          <Script
            id="meta-pixel"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');`,
            }}
          />
        )}
        {/* TikTok Pixel */}
        {tiktokPixelId && (
          <Script
            id="tiktok-pixel"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `!function (w, d, t) {
  w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(
var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script")
;n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
  ttq.load('${tiktokPixelId}');
  ttq.page();
}(window, document, 'ttq');`,
            }}
          />
        )}
      </head>
      <body
        className={`${interTight.variable} font-sans bg-white dark:bg-black min-h-screen`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "eProd",
              alternateName: ["eprod.io", "eprod", "e-prod", "e prod"],
              url: "https://www.eprod.io",
              logo: "https://www.eprod.io/images/logo/apple-touch-icon.png",
              description:
                "eProd (eprod.io) provides free online productivity tools, calculators, and AI utilities. No sign-up and no subscription.",
              sameAs: ["https://github.com/adilonam/saas"],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "eProd",
              alternateName: ["eprod.io", "eprod", "e-prod", "e prod"],
              url: "https://www.eprod.io",
              logo: "https://www.eprod.io/images/logo/apple-touch-icon.png",
              description:
                "Free online productivity tools from eProd (eprod.io)—PDFs, AI generators, trading and business calculators, and more. No sign-up required.",
              publisher: {
                "@type": "Organization",
                name: "eProd",
                alternateName: ["eprod.io", "eprod"],
                url: "https://www.eprod.io",
                logo: "https://www.eprod.io/images/logo/apple-touch-icon.png",
                sameAs: ["https://github.com/adilonam/saas"],
              },
              // No SearchAction: site search is UI-only (no crawlable ?q= URL).
            }),
          }}
        />
        {/* Google Tag Manager (noscript) */}
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {/* Meta Pixel (noscript) */}
        {metaPixelId && (
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element -- 1x1 tracking pixel, next/image not suitable */}
            <img
              height={1}
              width={1}
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        )}
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="eprod-theme">
          <Providers>{children}</Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
