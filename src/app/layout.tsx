import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Numerate Stocks",
  },
  formatDetection: {
    telephone: false,
  },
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
    <html lang="en" className={`${outfit.className} h-full antialiased`}>
      <head>
        <link rel="shortcut icon" href="icon.ico" type="image/x-icon" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="grid grid-rows-[auto_1fr_auto] min-h-screen">
        {/* <div className="border border-300-gray h-10">Header</div> */}
        {children}
        {/* <div className="border border-300-gray h-30">Footer</div> */}
      </body>
    </html>
  );
}
