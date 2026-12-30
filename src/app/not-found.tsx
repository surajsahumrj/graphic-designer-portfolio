import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div>
        <p className="eyebrow">404 · Page not found</p>
        <h1>Not in this edition.</h1>
        <Link className="quiet-link" href="/">Return to selected work</Link>
      </div>
    </main>
  );
}
