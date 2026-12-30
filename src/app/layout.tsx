import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shalini Verma — Graphic & Visual Communication Designer",
  description: "A curated portfolio of visual identities, packaging, editorial and campaign design by Shalini Verma.",
  icons: { icon: "/monogram.svg" },
  metadataBase: new URL("https://shaliniverma.netlify.app"),
  openGraph: {
    title: "Shalini Verma — Graphic & Visual Communication Designer",
    description: "A curated portfolio of visual identities, packaging, editorial and campaign design by Shalini Verma.",
    url: "https://shaliniverma.netlify.app",
    siteName: "Shalini Verma",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
