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
  title: "RTEAM – Right Technology Enhances Administration and Management",
  description:
    "RTEAM provides enterprise business systems tailored for the hospitality industry — hotels, resorts, restaurants, and golf clubs. 21+ years of experience delivering POS, hotel management, accounting, and membership solutions across the Philippines.",
  keywords: [
    "hotel management system",
    "POS system Philippines",
    "hospitality software",
    "restaurant POS BIR accredited",
    "membership management system",
    "accounting software hospitality",
    "RTEAM",
    "EasyCheckIn",
    "RTEAM POS",
    "ACCTSYS",
    "MEMSYS",
  ],
  openGraph: {
    title: "RTEAM – Reliable Business Systems Built for Hospitality",
    description:
      "21+ years of delivering tailored technology solutions for hotels, resorts, restaurants, and golf clubs across the Philippines.",
    type: "website",
    locale: "en_PH",
    siteName: "RTEAM Information Technology Consulting",
  },
  twitter: {
    card: "summary_large_image",
    title: "RTEAM – Reliable Business Systems Built for Hospitality",
    description:
      "21+ years of delivering tailored technology solutions for hotels, resorts, restaurants, and golf clubs across the Philippines.",
  },
  robots: {
    index: true,
    follow: true,
  },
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
