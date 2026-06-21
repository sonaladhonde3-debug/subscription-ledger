import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Subscription Ledger — track the quiet monthly bleed",
  description:
    "A free, private subscription tracker. Add every recurring charge and see your real monthly and yearly burn, broken down by category. No login, no bank linking, nothing leaves your browser.",
  openGraph: {
    title: "Subscription Ledger",
    description:
      "See exactly what your subscriptions are costing you — by month, by year, by category.",
    type: "website",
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
        className={`${fraunces.variable} ${inter.variable} ${plexMono.variable} font-body bg-cover text-paper min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
