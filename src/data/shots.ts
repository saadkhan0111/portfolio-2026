// Screenshots live in src/assets/work/<project-slug>/NN-name.png — the 01-* file is the cover.
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/work/*/*.{png,jpg,jpeg,webp}", { eager: true });

export type Shot = { src: ImageMetadata; name: string; alt: string; portrait: boolean };

// "03-admin-consultations.png" -> "admin consultations"
const pretty = (s: string) => s.replace(/^\d+-/, "").replace(/\.[a-z]+$/, "").replace(/-/g, " ");

export function shotsFor(slug: string, title: string): Shot[] {
  return Object.entries(files)
    .filter(([path]) => path.includes(`/work/${slug}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, mod]) => {
      const file = path.split("/").pop()!;
      const label = pretty(file);
      return {
        src: mod.default,
        name: label,
        alt: `${title} — ${label} screen`,
        portrait: mod.default.height > mod.default.width,
      };
    });
}
