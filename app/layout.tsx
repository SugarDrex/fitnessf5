import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./nav";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Best Gym in Bhopal | 5F Gym Fitness Transformation Center",
  description:
    "5F Gym — The best gym in Bhopal. Guaranteed body transformation with K11 certified trainers and fitness science based training. Call 9300057368. Located at Raisen Rd, Govindpura, Bhopal.",

  keywords: [
    "best gym in bhopal",
    "5f gym bhopal",
    "fitness transformation bhopal",
    "k11 certified trainer gym",
    "personal training bhopal",
    "weight loss gym bhopal",
    "muscle building bhopal",
    "govindpura gym",
    "raisen road gym",
    "body transformation center bhopal",
    "fitness science training",
    "best fitness center near me",
  ],

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  openGraph: {
    title: "5F Gym — Best Fitness Gym in Bhopal",
    description:
      "Guaranteed transformation with certified K11 trainers. Join 5F Gym Bhopal today.",
    url: "https://yourdomain.com",
    siteName: "5F Gym Bhopal",
    locale: "en_IN",
    type: "website",
  },

  alternates: {
    canonical: "https://yourdomain.com",
  },

  other: {
    "geo.region": "IN-MP",
    "geo.placename": "Bhopal",
    "geo.position": "23.2599;77.4126",
    "ICBM": "23.2599, 77.4126",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-900`}
      >
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
