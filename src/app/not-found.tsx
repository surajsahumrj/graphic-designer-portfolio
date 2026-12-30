import Link from "next/link";
export default function NotFound() {
  return (
    <main className="portfolio missing">
      <p>404</p>
      <h1>Page not found</h1>
      <Link className="pill" href="/#work">
        Back to work
      </Link>
    </main>
  );
}
