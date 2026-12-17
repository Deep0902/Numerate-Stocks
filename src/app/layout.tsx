import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegisterSW from "@/components/RegisterSW";
import SmoothScroll from "@/components/SmoothScroll";
import { THEME_SCRIPT } from "@/lib/theme-script";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://numerate-stocks.vercel.app"),
  title: {
    default: "Numerate Stocks | SGST and Stock Gain Calculator India",
    template: "%s | Numerate Stocks",
  },
  description:
    "Estimate SGST, future amount, pre-tax profit, tax payable, and effective gain after tax with an India-focused SGST and stock gain calculator. This tool provides estimates for planning and not financial or tax advice.",
  applicationName: "Numerate Stocks",
  keywords: [
    "SGST calculator",
    "Numerate Stocks",
    "stock gain calculator India",
    "stock profit calculator",
    "short term capital gains calculator",
    "STCG tax calculator India",
    "after tax return calculator",
    "investment gain calculator",
    "future stock price calculator",
    "effective gain after tax",
    "number of shares calculator",
    "Indian rupee stock calculator",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Numerate Stocks",
    title: "Numerate Stocks | SGST and Stock Gain Calculator India",
    description:
      "Calculate profit before tax, estimated tax payable, future amount, and effective gain after tax for stock trades in India.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Numerate Stocks | SGST and Stock Gain Calculator India",
    description:
      "Estimate stock profit, tax payable, and effective gain after tax in one simple calculator.",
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
    google: "swYWBYzRd8DK9pNsdXamVLGlCI1aVnFioBJk-H4gqaA",
  },
  category: "finance",
  icons: {
    icon: [{ url: "/icons/icon.svg", type: "image/svg+xml" }],
    apple: "/icons/icon-180.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Numerate Stocks",
  },
  formatDetection: {
    telephone: false,
  },
};

// viewportFit "cover": the page is drawn under the phone's status and gesture bars, so they show
// the app's own (theme-aware) background. theme-color is updated live by the theme script/toggle.
export const viewport: Viewport = {
  themeColor: "#ffffff",
  viewportFit: "cover",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Numerate Stocks",
  alternateName: "Numerate",
  url: "https://numerate-stocks.vercel.app",
  description:
    "India-focused SGST and stock gain calculator to estimate future amount, tax payable, and effective gain after tax.",
  inLanguage: "en-IN",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the theme script adds the "dark" class before React loads
    <html lang="en" className={`${outfit.className} h-full bg-gray-50 antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {/* Google Tag Manager */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TTS7QC67" />
        <script dangerouslySetInnerHTML={{ __html: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());" }} />
        <link rel="shortcut icon" href="icon.ico" type="image/x-icon" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="grid min-h-screen grid-rows-[auto_1fr_auto] bg-gray-50 pb-[env(safe-area-inset-bottom)] text-gray-900">
        <RegisterSW />
        <SmoothScroll />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
