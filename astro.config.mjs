// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Your live address, e.g. https://saadaslam.dev — set SITE_URL in the host's
// environment variables (or replace the fallback below) once the domain is ready.
// It powers canonical links, social-share previews and sitemap.xml.
// On Netlify git builds, URL is set automatically to the site's main address.
const site = process.env.SITE_URL || (process.env.NETLIFY ? process.env.URL : undefined) || undefined;

// https://astro.build/config
export default defineConfig({
  site,
  integrations: site ? [sitemap({ filter: (page) => !page.endsWith('/404/') })] : [],
  vite: {
    plugins: [tailwindcss()]
  }
});
