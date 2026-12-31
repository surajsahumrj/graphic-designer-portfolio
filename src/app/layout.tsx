import type { Metadata } from "next";
import { getPortfolioContent } from "../sanity/client";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://shaliniverma.netlify.app");
  const content = await getPortfolioContent();
  if (!content) return { metadataBase, title: "Portfolio" };
  const s = content.settings;
  const title = s.seoTitle || s.name + " — " + s.designation;
  const description = s.seoDescription || s.introduction;
  const image = s.socialImage || s.prints?.[0]?.src || content.projects[0]?.thumbnail;
  return {
    metadataBase,
    title: { default: title, template: "%s | " + s.name },
    description,
    ...(s.logo ? { icons: { icon: s.logo } } : {}),
    openGraph: { title, description, siteName: s.name, type: "website", locale: "en_IN", ...(image ? { images: [image] } : {}) },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
