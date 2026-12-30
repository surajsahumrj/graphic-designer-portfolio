import { Suspense } from "react";
import { connection } from "next/server";
import StudioClient from "./studio-client";

async function StudioContents() {
  await connection();
  return <StudioClient />;
}

export const metadata = {
  title: "Studio | Shalini Verma",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <Suspense fallback={<main className="studio-loading">Loading Studio…</main>}><StudioContents /></Suspense>;
}
