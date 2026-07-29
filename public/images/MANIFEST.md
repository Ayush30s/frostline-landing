# Frostline — image asset manifest

The site ships **zero photos** by design. The `<Media>` component
(`src/components/Media.jsx`) renders an on-brand gradient placeholder until you
drop real files here. To go live, add each asset below to this folder.

## File convention

For every entry, provide three formats (best → fallback) plus optional retina:

```
/public/images/<name>.avif      (preferred, smallest)
/public/images/<name>.webp      (wide support)
/public/images/<name>.jpg       (universal fallback)
/public/images/<name>@2x.avif   (optional retina)
/public/images/<name>@2x.webp
/public/images/<name>@2x.jpg
```

Generate the derivatives once with e.g. `squoosh`, `sharp`, or:

```bash
# jpg -> webp + avif at ~80 quality
npx @squoosh/cli --webp '{"quality":80}' --avif '{"cqLevel":28}' hero-truck.jpg
```

## Assets

| name | placement | subject | ratio | render size | overlay |
|---|---|---|---|---|---|
| `hero-truck` | Hero (full-bleed) | modern refrigerated truck on the road with fresh produce, cinematic dusk | 16/9 | 2400×1350 | bottom |
| `cold-storage` | About | organized temperature-controlled warehouse, clean racks, blue-white light | 4/3 | 1600×1200 | left |
| `svc-transport` | Services | reefer truck loading at a dock | 3/2 | 1200×800 | full |
| `svc-storage` | Services | frost-lined cold-storage aisle | 3/2 | 1200×800 | full |
| `svc-distribution` | Services | logistics hub / crates being sorted | 3/2 | 1200×800 | full |
| `svc-lastmile` | Services | driver delivering a chilled parcel | 3/2 | 1200×800 | full |
| `sustainability` | Sustainability | green farm fields, fresh produce, clean sky | 2/1 | 2000×1000 | left |
| `team-fleet` | Testimonials / CTA | logistics team in front of a refrigerated fleet | 16/9 | 2000×1125 | full |
| `footer-mono` | Footer | monochrome cold-chain scene, heavy dark overlay | 3/1 | 2400×800 | full |

Product close-ups (optional, for the "Kept cold for" strip): `cargo-seafood`,
`cargo-bakery`, `cargo-pharma`, `cargo-icecream`, `cargo-produce` — square, 800×800.

## Sourcing options

1. **Your own / brand shoot** — best. Just match the names above.
2. **AI-generated** — prompt for the subjects above at the listed dimensions.
3. **Free-licensed stock** — Unsplash / Pexels (free for commercial use; still
   review each license). Search terms: "refrigerated truck", "cold storage
   warehouse", "fresh produce farm", "logistics team".

> Keep the palette cool: refrigeration blues, fresh greens (brand `#008150`),
> clean whites, neutral grays. Prefer calm, uncluttered, premium compositions.

## Wiring a slot (example)

```jsx
import Media from './components/Media'

<Media name="cold-storage" alt="Frostline cold-storage facility"
       ratio="4/3" overlay="left" reveal sizes="(max-width:768px) 100vw, 50vw">
  <div className="self-end p-8">
    <h3 className="font-display text-3xl font-black text-white">Cold storage, done right</h3>
  </div>
</Media>
```
