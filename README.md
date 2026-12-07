# Saad Aslam — Portfolio

Astro 7 · Tailwind v4 · GSAP. A static site: `npm run build` writes plain HTML, CSS, JS and images to `dist/`, so it runs on any static host.

## Run locally

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # production build in dist/
npm run preview   # serve the production build
```

Node 22.23.4 or newer is required. The `.nvmrc` file pins Node 24.

## Edit content

| What | Where |
| --- | --- |
| Name, links, Calendly, email, stats, services, experience, FAQ | `src/data/site.ts` |
| Projects (cards on the home page) | `projects` in `src/data/site.ts` |
| Project case-study pages | `src/data/case-studies.ts` (keys match project `slug`) |
| Project screenshots | `src/assets/work/<slug>/NN-name.png`. The `01-*` file is the cover, and the file name becomes the caption. |
| Resume PDF | `public/resume/Saad_Aslam_Resume.pdf` |
| Social-share image | `public/og.png` (1200×630) |

To add a project, add an entry to `projects`, add a case study with the same key, and put its screenshots in `src/assets/work/<slug>/`. Images are converted to WebP at several sizes when the site is built.

`project-shots/` is the raw screenshot library and is git-ignored. Some of those images contain personal data, so only copy cleaned images into `src/assets/work/`.

## Contact form

Create a free form at [formspree.io](https://formspree.io), then paste its ID into `profile.formspreeId` in `src/data/site.ts`. Until then the form opens the visitor's email app.

## Deploy (Vercel, recommended)

1. Push this folder to a GitHub repository. It can be private.
2. On vercel.com, choose **Add New → Project**, import the repo and keep the detected **Astro** settings:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Under **Settings → Environment Variables**, add `SITE_URL`, set to your final address (for example `https://saadaslam.dev`), then redeploy. This turns on canonical links, absolute social-share image URLs, `sitemap-index.xml` and the sitemap line in `robots.txt`.
4. Under **Settings → Domains**, add your domain, then set the DNS records Vercel shows at your registrar.

Netlify and Cloudflare Pages work the same way: build command `npm run build`, publish directory `dist`, and the `SITE_URL` environment variable.

## After going live

- Submit `https://<your-domain>/sitemap-index.xml` in Google Search Console.
- Check the share preview with LinkedIn's Post Inspector.
- Update the website link on your resume, LinkedIn, Upwork and GitHub profiles.
