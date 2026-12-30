import { useState } from "react";
import { useClient, type SanityClient } from "sanity";
import {
  defaultSiteSettings as settings,
  projects,
  experiments,
  initialPrints,
} from "../app/data";

// Only called from an authenticated Studio tool. No secret is embedded in the site.
async function importPortfolio(
  client: SanityClient,
  progress: (status: string) => void,
) {
  const existing = await client.fetch<number>(
    'count(*[_type in ["project","experiment","siteSettings"]])',
    {},
    { perspective: "raw" },
  );
  if (existing)
    throw new Error(
      "This dataset already has portfolio documents or drafts. Open Structure to edit them. The import only runs on an empty portfolio.",
    );
  const media = new Map<string, string>();
  const paths = new Set<string>([settings.resumeUrl]);
  projects.forEach((p) => {
    paths.add(p.thumbnail);
    p.sections.forEach((s) => {
      if (s.image) paths.add(s.image);
    });
  });
  experiments.forEach((e) => paths.add(e.image));
  settings.exhibitions.forEach((e) => {
    if (e.certificate) paths.add(e.certificate);
  });
  initialPrints.forEach(([key]) => paths.add("/art/" + key + ".webp"));
  const queue = [...paths];
  async function upload() {
    for (let path = queue.shift(); path; path = queue.shift()) {
      const response = await fetch(path);
      if (!response.ok) throw Error("Unable to retrieve " + path);
      const file = await response.blob();
      const filename = "sv-" + path.split("/").pop();
      const asset = path.endsWith(".pdf")
        ? await client.assets.upload("file", file, { filename })
        : await client.assets.upload("image", file, { filename });
      media.set(path, asset._id);
      progress("Uploaded " + media.size + " of " + paths.size + " files");
    }
  }
  const workers = await Promise.allSettled([upload(), upload(), upload()]);
  for (const w of workers) if (w.status === "rejected") throw w.reason;
  const ref = (path: string) => ({
    _type: "reference",
    _ref: media.get(path)!,
  });
  const image = (path: string) => ({ _type: "image", asset: ref(path) });
  const tx = client.transaction();
  projects.forEach(({ slug, thumbnail, surface, sections, ...p }, i) => {
    tx.create({
      ...p,
      _type: "project",
      _id: "portfolio-project-" + slug,
      slug: { _type: "slug", current: slug },
      order: i + 1,
      status: p.status || "Published",
      thumbnail: image(thumbnail),
      surface: surface ? { _type: "color", hex: surface, alpha: 1 } : undefined,
      sections: sections.map((s, j) => ({
        ...s,
        _key: "section" + j,
        _type: "textSection",
        image: s.image ? image(s.image) : undefined,
      })),
    });
  });
  experiments.forEach(({ image: src, ...e }, i) => {
    tx.create({
      ...e,
      _id: "portfolio-study-" + i,
      _type: "experiment",
      order: i + 1,
      published: true,
      artwork: image(src),
    });
  });
  const { resumeUrl, education, exhibitions, ...profile } = settings;
  tx.create({
    ...profile,
    _type: "siteSettings",
    _id: "portfolio-settings",
    resume: { _type: "file", asset: ref(resumeUrl) },
    prints: initialPrints.map(([key, alt], i) => ({
      ...image("/art/" + key + ".webp"),
      _key: "print" + i,
      alt,
    })),
    education: education.map((e, i) => ({
      ...e,
      _key: "degree" + i,
      _type: "educationItem",
    })),
    exhibitions: exhibitions.map((e, i) => ({
      ...e,
      _key: "activity" + i,
      _type: "activityItem",
      certificate: e.certificate ? image(e.certificate) : undefined,
    })),
    replaceProjects: true,
    replaceExperiments: true,
  });
  progress("Publishing portfolio documents…");
  await tx.commit();
}

export function ImportPortfolio() {
  const client = useClient({ apiVersion: "2026-01-01" });
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  async function run() {
    setBusy(true);
    setMessage("Checking the dataset…");
    try {
      await importPortfolio(client.withConfig({ useCdn: false }), setMessage);
      setMessage(
        "Portfolio imported. Open Structure to edit your projects, artwork and profile.",
      );
      setDone(true);
    } catch (err) {
      setMessage(
        err instanceof Error
          ? err.message
          : "Import failed. Check your Studio permissions and try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <div
      style={{
        maxWidth: 580,
        margin: "48px auto",
        padding: 24,
        lineHeight: 1.55,
        fontFamily: "system-ui",
      }}
    >
      <h2>Import Shalini’s portfolio</h2>
      <p>
        Use this once on an empty portfolio. It publishes {projects.length}{" "}
        projects, {experiments.length} studies and your profile with the résumé,
        contact details and four certificates to {client.config().projectId} /{" "}
        {client.config().dataset}.
      </p>
      <p>
        Keep this tab open until the upload finishes. Existing documents will
        not be replaced.
      </p>
      <button
        type="button"
        disabled={busy || done}
        style={{
          font: "inherit",
          padding: "10px 18px",
          cursor: "pointer",
          borderRadius: 6,
        }}
        onClick={run}
      >
        {busy ? "Importing…" : done ? "Imported" : "Import and publish"}
      </button>
      <p role="status">{message}</p>
    </div>
  );
}
