import { getPortfolioContent } from "../sanity/client";
import HomePageClient from "./home-page-client";

export default async function HomePage() {
  const content = await getPortfolioContent();
  return <HomePageClient {...content} />;
}
