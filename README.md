# Shalini Verma
**Visual communication designer · Varanasi, India**

[View my portfolio](https://shaliniverma.netlify.app/) · [Behance](https://www.behance.net/shaliniverma_23) · [LinkedIn](https://www.linkedin.com/in/shalini-verma-a30b013a5/)

I design identities, packaging and illustrated publications. I’m studying Applied Art at Banaras Hindu University, where my MFA focuses on Integrated Marketing Communication Design.

## Selected work

- [Tattvik](https://shaliniverma.netlify.app/work/tattvik) · Identity and packaging built around the lotus.
- [Baati Chokha](https://shaliniverma.netlify.app/work/baati-chokha) · An illustrated menu shaped like an archway for a Banarasi meal.
- [Temples of Varanasi](https://shaliniverma.netlify.app/work/temples-of-varanasi) · A fold-out guide that opens into a city skyline.

[Explore the full collection](https://shaliniverma.netlify.app/#work) · [See my experiments in lettering, print and photography](https://shaliniverma.netlify.app/#playground)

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

Use the Node.js version in `.nvmrc`. Studio handles editor sign-in. Public portfolio reads need no token.

```sh
npm ci
cp .env.example .env.local
npm run dev -- -p 3333
```

Open [the local portfolio](http://localhost:3333) or [local Studio](http://localhost:3333/studio).

```sh
npm run lint
npx sanity schema validate
npm run check:public
npm run build
```

Review staged changes before pushing. The build checks for common credential patterns, tracked media and a missing homepage. Netlify deploys the main branch. Manage all portfolio media in Studio. Earlier Git revisions retain their original files.

</details>

Artwork and personal documents © Shalini Verma. Brand marks belong to their respective owners. Academic campaigns are presented as student work.
