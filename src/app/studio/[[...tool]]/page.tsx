import { Suspense } from "react";
import { connection } from "next/server";
import StudioClient from "./studio-client";

async function StudioContents() {
  await connection();
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  if (!projectId || projectId.startsWith("replace-")) {
    return (
      <main className="studio-setup">
        <div>
          <p className="eyebrow">Studio setup</p>
          <h1>Connect your Sanity project to continue.</h1>
          <p>Add your Sanity project ID and dataset to the site environment, then redeploy. Studio will use Sanity sign-in; no admin credentials belong in this site.</p>
          <a className="quiet-link" href="https://www.sanity.io/manage" target="_blank" rel="noreferrer">Open Sanity projects ↗</a>
        </div>
      </main>
    );
  }
  return <StudioClient />;
}

export const metadata = {
  title: "Studio | Shalini Verma",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <Suspense fallback={<main className="studio-loading">Loading Studio…</main>}><StudioContents /></Suspense>;
}
