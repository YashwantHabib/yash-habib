import type { Metadata } from "next";
import Script from "next/script";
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
  title: "Yashwant habib",
  description: "Portfolio",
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
      <body className="min-h-full flex flex-col bg-slate-950">
        <div className="mx-auto flex w-full max-w-2xl flex-col px-6 py-16">
          {children}
        </div>
        {/* <Script src="/space.js" strategy="afterInteractive" /> */}
        <Script src="/runner.js" strategy="afterInteractive" />
        {/* <Script src="/seasons.js" strategy="afterInteractive" /> */}
        {/* <Script src="/plane.js" strategy="afterInteractive" /> */}
      </body>
    </html>
  );
}
