# Shalini Verma · Visual communication portfolio

[Portfolio](https://shaliniverma.netlify.app/) · [Edit in Sanity Studio](https://shaliniverma.netlify.app/studio)

An editorial, responsive portfolio for visual communication, branding, packaging, illustration and campaigns. Artwork viewers support keyboard and touch navigation, full-size zoom and reduced-motion preferences.

## Manage the entire portfolio in Studio

Sign into [Studio](https://shaliniverma.netlify.app/studio) with access to the existing [Sanity project](https://www.sanity.io/organizations/ooyyv4k27/project/0yx4dlne).

- **Projects:** add or edit a project, cover, gallery images, descriptions, categories, colours and order. Set its status to Published or Ongoing, and publish. Featured projects appear first on the home page.
- **Playground:** upload artwork and edit its title, category and alternative text. Set Published and publish the document.
- **Site settings → Profile:** edit the name, designation, introduction, about text, location and hero shuffle images.
- **Site settings → Contact:** update the published contact details, social links and résumé PDF.
- **Site settings → Background:** edit education, design skills, software, languages, achievements and certificates. For new upright certificates choose Flat / upright; the other options correct the two original photographs.
- **Site settings → Appearance & SEO:** change the logo, accent colour, search/share text and social preview image.
- **Site settings → Navigation:** customise menu labels, section descriptions and visible sections.

Publish after editing. The site refreshes published content after its 60-second cache window; the first request after expiry may initiate regeneration. All images and the résumé are served from Sanity's asset CDN. Published documents are the only source of portfolio content; deleting or unpublishing an item does not resurrect a bundled copy. If the CMS is unavailable and no cached response is available, the site displays a temporary availability message.

The dataset is public because it powers a public portfolio. Only publish information and assets intended for public viewing. Keep credentials out of Studio documents and the repository.

## Run locally

Use Node.js 22.21 or newer and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev -- -p 3333
```

Open [the site](http://localhost:3333) or [Studio](http://localhost:3333/studio).

| Setting | Default |
| --- | --- |
| NEXT_PUBLIC_SANITY_PROJECT_ID | `0yx4dlne` |
| NEXT_PUBLIC_SANITY_DATASET | `production` |
| NEXT_PUBLIC_SITE_URL | `https://shaliniverma.netlify.app` |

Studio authenticates editors directly. Allow credentials for exact Studio origins in Sanity API settings. No private token is needed for public published reads.

## Verify and deploy

```sh
npm run lint
npx sanity schema validate
npm run build
npm start
```

Netlify runs the Next.js application. The current Git tree intentionally contains no artwork, certificates, logos, social preview images or résumé files. Upload all future assets through Studio, not GitHub. Previous commits remain available as history.

- [Schema definitions](src/sanity/schemaTypes)
- [Published content query](src/sanity/client.ts)
- [Release notes](CHANGELOG.md)

## Credits

Portfolio artwork and personal documents belong to Shalini Verma. Brand names and marks belong to their respective owners. Academic campaign concepts are presented as student work. DM Sans and Instrument Serif are served locally through Fontsource.
