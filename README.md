# Shalini Verma · Design portfolio

[View portfolio](https://shaliniverma.netlify.app/) · [Selected work](https://shaliniverma.netlify.app/#work) · [Playground](https://shaliniverma.netlify.app/#playground) · [Release history](https://github.com/surajsahumrj/graphic-designer-portfolio/releases)

Shalini Verma is a visual communication designer in Varanasi studying Applied Art at Banaras Hindu University. Her portfolio brings together packaging, identity, illustration, campaigns and publication design.

Visitors can browse by discipline, switch between grid and list views, then inspect individual pieces with swipe, keyboard navigation and zoom. [Behance](https://www.behance.net/shaliniverma_23) · [LinkedIn](https://www.linkedin.com/in/shalini-verma-a30b013a5/)

## What changed

The current homepage leads with design disciplines and supports full mascot illustrations in Selected Work. These updates follow [v1.2.0](https://github.com/surajsahumrj/graphic-designer-portfolio/releases/tag/v1.2.0), which added cover layout controls, responsive previews and build checks.

| Release | Main change |
| --- | --- |
| [v1.2.0](https://github.com/surajsahumrj/graphic-designer-portfolio/releases/tag/v1.2.0) | Choose a full design or a cropped cover, with the original available for zoom. |
| [v1.1.0](https://github.com/surajsahumrj/graphic-designer-portfolio/releases/tag/v1.1.0) | Moved portfolio content and media into Sanity Studio. |
| [v1.0.0](https://github.com/surajsahumrj/graphic-designer-portfolio/releases/tag/v1.0.0) | Introduced case studies, filters, artwork browsing and the embedded editor. |

<details>
<summary>Editing the portfolio</summary>

Sign in to [Sanity Studio](https://shaliniverma.netlify.app/studio) with an authorised editor account.

- **Projects** holds case studies, gallery images, colours, categories, order and featured work. Under **Artwork → Cover layout**, choose **Show full design** for a poster or **Fill cover** and adjust the hotspot for a close-up. Set the project status to Published or Ongoing, then publish the document.
- **Playground** holds studies and their descriptions. Enable Published and publish the document.
- **Site settings** holds the introduction, prints, biography, résumé, contact links, education, certificates, menu labels, accent colour and sharing preview.

The site refreshes published content on demand after a one-minute cache interval. The dataset is public. Only upload material intended for visitors. Keep credentials and private notes out of Studio and version control.

</details>

<details>
<summary>Local development and checks</summary>

Use Node.js 22.22.0 as pinned in [.nvmrc](.nvmrc). The Next.js site reads published content from Sanity. Public reads need no token. Studio handles editor sign-in.

```sh
npm ci
cp .env.example .env.local
```

Check `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` and `NEXT_PUBLIC_SITE_URL` in `.env.local` before starting the dev server. [Configuration defaults](src/sanity/config.ts) point to the live dataset, so use a separate dataset for test edits.

Run `npm run dev -- -p 3333`. Open [the local portfolio](http://localhost:3333) or [local Studio](http://localhost:3333/studio).

```sh
npm run lint
npx sanity schema validate
npm run check:public
npm run build
```

Review staged changes before pushing. The build checks for common credential patterns, tracked media and a missing homepage. Netlify deploys the main branch. Manage all portfolio media in Studio. Earlier Git revisions retain their original files.

</details>

Artwork and personal documents © Shalini Verma. Brand marks belong to their respective owners. Academic campaigns are presented as student work.
