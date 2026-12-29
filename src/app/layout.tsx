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
  title: "CIPHER — Cyber Intelligence Platform",
  description:
    "CIPHER is a unified cyber-command platform for OSINT reconnaissance and active security operations. Real-time threat intelligence, entity mapping, and parallel scan execution.",
  keywords: [
    "CIPHER",
    "Cyber Command",
    "Cybersecurity",
    "Penetration Testing",
    "Threat Intelligence",
    "Reconnaissance",
  ],
  authors: [{ name: "CIPHER Platform" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "CIPHER — Cyber Intelligence Platform",
    description:
      "Unified cyber defense & active security operations platform with real-time streaming intelligence.",
    siteName: "CIPHER",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
