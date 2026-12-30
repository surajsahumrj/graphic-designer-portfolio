import { getPortfolioContent } from "../sanity/client";
import HomePageClient from "./home-page-client";
export const revalidate = 60;

export default async function HomePage() {
  const content = await getPortfolioContent();
  return <HomePageClient {...content} />;
}
export const metadata = { alternates: { canonical: "/" } };
