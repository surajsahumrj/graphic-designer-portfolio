# Shalini Verma — Portfolio

An editorial portfolio for graphic and visual communication design. The interface uses a restrained white-and-charcoal palette, Geist and Instrument Serif, and motion that respects reduced-motion preferences.

## Run locally

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without Sanity credentials the site uses its included project descriptions and marks artwork slots as awaiting original uploads; it does not fabricate portfolio imagery.

## Sanity Studio

1. Create a Sanity project and a dataset (the default dataset name is `production`).
2. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in `.env.local`.
3. Add `http://localhost:3000` and `https://shaliniverma.netlify.app` as allowed CORS origins in the Sanity project settings.
4. Run the site and open `/studio`; editors sign in with their Sanity account.
5. Create `Site settings` and `Project` documents. Set project status to **Published** or **Ongoing** to make it public; **Draft** projects stay out of public queries.
6. Upload original thumbnails, hero artwork and case-study images in Studio. Add image descriptions, set display order, and mark the featured project.
7. Publish only approved Playground items. Add a résumé PDF to Site settings when available.

Studio uses Sanity's hosted authentication. No admin token is bundled into client code. Public image and content reads use the public dataset; keep any private credentials out of `NEXT_PUBLIC_*` variables.

## Deploy to the existing Netlify site

The current public site is [shaliniverma.netlify.app](https://shaliniverma.netlify.app). Configure the same Sanity variables and `NEXT_PUBLIC_SITE_URL` in the Netlify site's environment settings before deploying. Keep the existing Next.js-aware Netlify build/deploy integration; use `npm run build` to validate a production build locally.

## Project content and artwork

The local project entries in `src/app/data.ts` keep the known project descriptions available before CMS setup. Once published Sanity projects exist, those documents drive the home gallery and project pages. Artwork is never replaced with stock or generated project visuals; each empty art slot is intended to be replaced by an upload from Studio.
