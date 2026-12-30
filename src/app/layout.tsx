import type { Metadata } from "next";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";

const title = "Shalini Verma — Graphic Designer & Illustrator";
const description =
  "Packaging, publications, visual identities and illustrated campaigns by Shalini Verma, an MFA Applied Art student in Varanasi, India.";
export const metadata: Metadata = {
  title: { default: title, template: "%s | Shalini Verma" },
  description,
  icons: { icon: "/monogram.svg" },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://shaliniverma.netlify.app",
  ),
  openGraph: {
    title,
    description,
    siteName: "Shalini Verma",
    images: [
      {
        url: "/portfolio-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Shalini Verma’s portfolio with an illustrated self-portrait and print work",
      },
    ],
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/portfolio-preview.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
