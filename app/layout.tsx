import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RULLL07 — Premium Computer Hardware",
  description:
    "Hardware, Gaming Gear & Office Station. Premium components for every kind of builder.",
  openGraph: {
    title: "RULLL07",
    description: "Elevate Your Gear with RULLL07",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body
        className="antialiased"
        style={{
          fontFamily: "var(--font-dm-sans), sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
