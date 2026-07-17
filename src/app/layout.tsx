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
  title: "Numerate Stocks",
  description:
    "Simple stock profit calculator to help understand profits after a trade",
  applicationName: "Numerate",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Numerate Stocks",
  },
  formatDetection: {
    telephone: false,
  },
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
        <meta
          name="google-site-verification"
          content="swYWBYzRd8DK9pNsdXamVLGlCI1aVnFioBJk-H4gqaA"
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
