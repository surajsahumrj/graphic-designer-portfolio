import Link from "next/link";
import { getPortfolioContent } from "../sanity/client";
import HomePageClient from "./home-page-client";
export const revalidate = 60;

export default async function HomePage() {
  const content = await getPortfolioContent();
  if (!content) return <main className="portfolio missing"><h1>Portfolio temporarily unavailable</h1><p>Please try again shortly.</p><Link className="pill" href="/">Refresh</Link></main>;
  return <HomePageClient {...content} />;
}
export const metadata = { alternates: { canonical: "/" } };
