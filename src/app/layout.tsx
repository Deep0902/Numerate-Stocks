import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Numerate",
  description: "Simple stock profit calculator help understand profits after a trade",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="shortcut icon" href="icon.ico" type="image/x-icon" />
      </head>
      <body className="grid grid-rows-[auto_1fr_auto] min-h-screen">
        {/* <div className="border border-300-gray h-10">Header</div> */}
        {children}
        {/* <div className="border border-300-gray h-30">Footer</div> */}
      </body>
    </html>
  );
}
