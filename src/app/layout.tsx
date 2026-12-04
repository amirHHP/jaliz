import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const vazirmatn = localFont({
  src: [
    {
      path: "./fonts/Vazirmatn-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Vazirmatn-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Vazirmatn-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-vazirmatn",
  display: "swap",
});

const geistSans = localFont({
  src: "./fonts/Geist-Regular.woff2",
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMono-Regular.woff2",
  variable: "--font-geist-mono",
  display: "swap",
});

import { LanguageProvider } from "@/components/LanguageProvider";
import { AuthProvider } from "@/components/AuthProvider";
import { PlantsProvider } from "@/components/PlantsProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { WateringNotificationProvider } from "@/components/WateringNotificationProvider";
import { MarketplaceProvider } from "@/components/MarketplaceProvider";
import { CartProvider } from "@/components/marketplace/CartProvider";
import { CartConflictModal } from "@/components/marketplace/CartConflictModal";
import { CartDrawer } from "@/components/marketplace/CartDrawer";
import { BottomNav } from "@/components/BottomNav";
import { InstallPrompt } from "@/components/InstallPrompt";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { getCanonicalSiteUrl } from "@/lib/siteUrl";

export const maxDuration = 60;

export const viewport: Viewport = {
  themeColor: "#12382e",
};

export const metadata: Metadata = {
  metadataBase: new URL(getCanonicalSiteUrl()),
  title: {
    default: "جالیز | مراقبت هوشمند از گیاهان آپارتمانی، تشخیص بیماری و بازارچه",
    template: "%s | جالیز",
  },
  description:
    "تشخیص آنلاین بیماری و آفت گیاهان با هوش مصنوعی، یادآور هوشمند آبیاری، دانشنامه گیاهان آپارتمانی و بازارچه خرید و فروش گیاه، بذر و ابزار باغبانی.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "جالیز",
  },
  keywords: [
    "مراقبت از گیاهان آپارتمانی",
    "تشخیص بیماری گیاه با عکس",
    "یادآور آبیاری",
    "دانشنامه گیاهان آپارتمانی",
    "فروشگاه گیاه",
    "بذر",
    "قلمه",
    "ابزار باغبانی",
    "jaliz",
    "جالیز",
  ],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "جالیز",
    url: getCanonicalSiteUrl(),
    title: "جالیز | مراقبت هوشمند از گیاهان آپارتمانی، تشخیص بیماری و بازارچه",
    description:
      "تشخیص آنلاین بیماری گیاهان با هوش مصنوعی، یادآور آبیاری، دانشنامه تخصصی و بازارچه خرید و فروش گل و گیاه.",
    images: [
      {
        url: "/screenshots/desktop.png",
        width: 1920,
        height: 1080,
        alt: "جالیز - دستیار هوشمند مراقبت از گیاهان آپارتمانی",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "جالیز | مراقبت هوشمند از گیاهان آپارتمانی، تشخیص بیماری و بازارچه",
    description:
      "تشخیص آنلاین بیماری گیاهان با هوش مصنوعی، یادآور آبیاری، دانشنامه تخصصی و بازارچه گل و گیاه.",
    images: ["/screenshots/desktop.png"],
  },
};

const SITE_URL = getCanonicalSiteUrl();

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "جالیز | Jaliz",
      url: SITE_URL,
      logo: `${SITE_URL}/icons/icon-512x512.png`,
      description:
        "پلتفرم هوشمند مراقبت از گیاهان آپارتمانی، یادآور آبیاری، تشخیص آنلاین آفت و بازارچه تخصصی گل و گیاه.",
      sameAs: ["https://cafebazaar.ir/app/ir.noxte.jaliz.twa"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "جالیز",
      inLanguage: "fa-IR",
      description:
        "تشخیص بیماری گیاهان با هوش مصنوعی، دانشنامه نگهداری گیاهان آپارتمانی، یادآور آبیاری و بازارچه گل و گیاه.",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/wiki?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('jaliz-theme');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col pb-16 md:pb-0">
        <LanguageProvider>
          <AuthProvider>
            <PlantsProvider>
              <ThemeProvider>
                <WateringNotificationProvider>
                  <MarketplaceProvider>
                    <CartProvider>
                      {children}
                      <CartConflictModal />
                      <CartDrawer />
                      <BottomNav />
                      <InstallPrompt />
                    </CartProvider>
                  </MarketplaceProvider>
                </WateringNotificationProvider>
              </ThemeProvider>
            </PlantsProvider>
          </AuthProvider>
        </LanguageProvider>
        <SpeedInsights />
        <Analytics />
        <GoogleAnalytics gaId="G-FRDP1WTKXW" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .catch(function(err) { console.log('SW registration failed:', err); });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
