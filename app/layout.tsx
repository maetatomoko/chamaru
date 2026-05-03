import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CHAMARU - カスタマーサービス",
  description: "CHAMARUカスタマーサービスセンターへようこそ。担当者のCHAMARUが丁寧にご対応いたします。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${geistSans.variable} h-full antialiased`} data-google-analytics-opt-out="" suppressHydrationWarning>
      <body className="h-full flex flex-col min-h-svh">{children}</body>
    </html>
  );
}
