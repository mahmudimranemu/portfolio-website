# Images

Upload images and videos here and the site picks them up by file name — no code changes.

- One folder per page. The **file name** (without extension) says where it goes, e.g. `real-estate/hero-render.jpg`.
- Any of `.jpg .jpeg .png .webp .avif` for images, `.mp4 .webm` for videos (used as muted loops).
- If a video and an image share a name, the video is used.
- Use lowercase names exactly as listed in each folder's README.
- Until a file exists, the page shows a grey placeholder with the file name it is waiting for and the size to export at.
- `pnpm dev` updates live; for the published site, run `pnpm build` (or redeploy) after adding files.
- Only upload client work you have permission to show, with names, phone numbers and prices blurred where needed.

| Folder | Page |
| --- | --- |
| `home/` | Home |
| `about/` | About Me (the portrait is also used on the real estate page) |
| `real-estate/` | Real estate |
| `masjid-islamic-centre/` | Masjid and Islamic centre |
| `charity-nonprofit/` | Charity and non-profit |
| `corporate-consumer-brands/` | Corporate |
| `travel/`, `consultancy/`, `small-business/` | Unpublished industry pages |
| `work/<client>/` | One folder per client: `cover` image for their card and case study |
| `work/`, `contact/`, `privacy/` | Only needed for a hero background (`hero`) |

## Hero backgrounds

Every page's hero can show a background image or video loop behind its headline (with a dark fade so the text stays readable).

- `home/hero` is the **shared default**: upload just this one and every page gets it.
- To give a page its own, add `hero` to that page's folder, e.g. `about/hero.jpg`, `contact/hero.jpg`, `work/hero.jpg`, `privacy/hero.jpg`, `masjid-islamic-centre/hero.jpg`.
- Case studies use `work/<client>/hero`, then their `cover`, then the shared default.
- With no image at all, the hero stays plain and light.

## Image sizes

Export at these sizes. A different size with the same shape (ratio) also works; the image fills its box and anything outside that shape is cropped.

| Slot | Size |
| --- | --- |
| `about/portrait` | 1200 × 1500 px (4:5) |
| `real-estate/hero-render` | 2000 × 1500 px (4:3) |
| `real-estate/interior`, `view` | 1200 × 900 px (4:3) |
| `real-estate/reel-frame` | 1080 × 1350 px (4:5) |
| `real-estate/render` | 1920 × 1080 px (16:9) |
| `<page>/hero` | 1920 × 1080 px (16:9), or 2400 × 1350 px for sharper large screens. Fills the hero, so edges may be cropped. |
| `<page>/tile` | 1200 × 900 px (4:3) |
| `work/<client>/cover` | 1600 × 1200 px (4:3). On the case-study page it is the hero background (unless that client has a `hero`), so keep the important part in the middle. |

The same table lives in `src/lib/media.ts` (`slotSizes`); change both together.

File size: keep images under about 500 KB (export as .webp or quality-80 .jpg); hero videos under about 8 MB.
