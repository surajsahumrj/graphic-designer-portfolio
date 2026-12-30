# Shalini Verma · Graphic design & illustration

[Portfolio](https://shaliniverma.netlify.app/) · [Behance](https://www.behance.net/shaliniverma_23) · [LinkedIn](https://www.linkedin.com/in/shalini-verma-a30b013a5/) · [Résumé](public/shalini-verma.pdf)

[![Shalini Verma’s portfolio with an illustrated portrait and a stack of prints](public/portfolio-preview.jpg)](https://shaliniverma.netlify.app/)

Shalini is an MFA student in Applied Art at Banaras Hindu University, Varanasi. Her work ranges from a hexagonal ritual box to a die-cut guide that unfolds into the city’s skyline.

The portfolio presents **11 project stories**, **15 studies** and **four certificates**. The gallery supports touch, keyboard navigation, full-screen viewing and zoom up to 400%. Motion follows the visitor’s reduced-motion preference.

## Edit the portfolio

Open [Sanity Studio](https://shaliniverma.netlify.app/studio) and sign in as a member of [the Sanity project](https://www.sanity.io/organizations/ooyyv4k27/project/0yx4dlne).

1. **First setup** — The site works immediately from the bundled files. To manage the collection in an empty Studio, open **Import portfolio** and choose **Import and publish** once. This publishes the project images, studies, contact information, résumé and certificates to the selected dataset. The tool stops if portfolio documents or drafts already exist.
2. **Projects** — In Structure, add a Project with a unique slug, cover image, description and sections. Choose Published or Ongoing, then publish the document. Use Featured and Display order for the front page.
3. **Playground** — Add an experiment with its artwork, category and image description. Switch on Published and publish the document.
4. **Site settings** — Edit the introduction, the three to five shuffle images, education, skills, links, résumé and certificates. Keep one settings document. The most recently updated one is used.
5. Changes refresh on the next request after the 60-second cache window. A second visit may be needed while the site regenerates.

Before import, published projects with a matching slug override the local entry and new projects join the gallery. After import, both “Show only Studio” options are enabled so that removing a published item also removes it from the gallery. If Sanity becomes unreachable, the original local edition remains available.

## Run locally

Use Node.js 22.21 or newer and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open [the site](http://localhost:3000) or [Studio](http://localhost:3000/studio). The existing Studio is embedded in Next.js. Its configuration is shared by the website and the Sanity CLI.

| Setting | Default |
| --- | --- |
| NEXT_PUBLIC_SANITY_PROJECT_ID | `0yx4dlne` |
| NEXT_PUBLIC_SANITY_DATASET | `production` |
| NEXT_PUBLIC_SITE_URL | `https://shaliniverma.netlify.app` |

The public site reads published documents. Studio uses the signed-in editor’s permissions. In Sanity API settings, allow credentials for the exact production and local origins used for editing. Keep private tokens out of browser settings and the repository.

## Verify and deploy

```sh
npm run lint
npx sanity schema validate
npm run build
npm start
```

Deploy the Next.js application with the Next.js runtime on Netlify using `npm run build`. Studio and on-demand project routes need the runtime. Update the site URL and the allowed Studio origins when changing domains.

- [Portfolio content](src/app/data.ts) and [artwork](public/art) provide the bundled edition.
- [Sanity configuration](sanity.config.ts) registers the official colour input for the accent and surface fields. [Schemas](src/sanity/schemaTypes) define editor controls.
- [The gallery](src/app/gallery.tsx) displays the uploaded certificates upright. The two phone photos use four-corner perspective correction while preserving the original documents.
- [Release notes](CHANGELOG.md)

## Credits

Portfolio artwork and personal documents belong to Shalini Verma. Brand names and marks belong to their respective owners. Academic campaign concepts are presented as student work. The typefaces are DM Sans and Instrument Serif, served locally through Fontsource.
