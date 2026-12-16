# NIRAI — Website Design & Development Studio (Mumbai)

Built with React 19, TypeScript, Tailwind CSS v4 and Vite. There are **no animation libraries**: all motion is CSS, SVG, IntersectionObserver and small `requestAnimationFrame` loops that write directly to the DOM, with no React re-renders while scrolling.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in /dist
```

## Identity

- **Monogram:** `src/components/brand/Monogram.tsx` rebuilds the N as geometry: five bars woven under one diagonal, each with a taupe shadow. It can assemble bar by bar, draw itself as line work, or drift with the pointer.
- **Palette:** ink `#151413`, peach `#FBE1D3` and taupe `#8D7E77`, all taken from the logo, plus sand `#EDE6DF` for light sections.
- **Type:** Inter Tight for everything and JetBrains Mono for meta labels. Fraunces appears only inside project art direction.

## The experience (section 26 of the brief)

| Brief item | Where it lives |
| --- | --- |
| A. Cinematic intro | `fx/Intro.tsx` · the monogram draws itself, fills in, then the wordmark and tagline appear, and the screen splits along the logo's diagonal. About 3s, skippable with a button, Esc or Enter, and shown once per session |
| B. Experimental hero | Edge-to-edge wordmark measured to fit the exact width, an oversized monogram behind that follows the pointer, and lines of the tagline revealing in turn |
| C. Premium scroll | A showreel that grows from an inset frame to full-bleed, a manifesto whose words light up as you scroll, a pinned horizontal work gallery, sticky stacking process cards and a scroll indicator with rolling section numbers |
| D. Interactive portfolio | Hover-roll titles, an index list with a preview that follows the cursor, and project pages that each take on their own palette and typeface, joined by a diagonal page wipe |
| E. Brand elements | In the services section, the monogram rearranges itself into a different diagram for each discipline. The contact line traces the logo's diagonal |
| H. Visual surprise | **Jaali:** a lattice screen built only from the monogram's diagonal. Scattered strokes settle into an interlocking pattern as you scroll |
| I. Contact | "GOOD IDEAS DESERVE TO BE BUILT.", plus a form with service and budget chips, WhatsApp and email |
| J. Performance | Looping animations pause when off-screen, and scroll effects only run while their section is in view |
| K. Mobile | The horizontal gallery becomes a native swipe, the menu opens with a clip-path reveal, the type is fluid and there is a thin progress bar |

**Accessibility:** the site has no custom cursor, so the system cursor always behaves normally. It respects `prefers-reduced-motion`: the intro is skipped, pinned sections become normal scrolling and nothing is hidden behind animation. Every control works with the keyboard.

## ⚙️ Business configuration (do this first)

Open **`src/data/site.ts`** and fill in the `CONFIG` block at the top:

```ts
email: '[ADD OFFICIAL EMAIL]',
phone: '[ADD OFFICIAL PHONE]',
whatsapp: '[ADD OFFICIAL WHATSAPP NUMBER]',   // digits with country code, e.g. 919820012345
instagram: '[ADD OFFICIAL INSTAGRAM URL]',
linkedin: '[ADD OFFICIAL LINKEDIN URL]',
```

Any value still in `[square brackets]` counts as **not configured**:
- it is never shown as real contact info
- its link is rendered as a disabled "coming soon" item
- no `wa.me` link is generated until a valid WhatsApp number (10 or more digits) is set

When you fill a value in, its link switches on automatically everywhere it appears (contact section, footer and mobile menu). I tested this with sample values.

## Pricing, payment and founding offer

All of these live in `src/data/site.ts`:

| Setting | What it controls |
| --- | --- |
| `packages` | Starter ₹3,999 and Professional ₹7,999: descriptions and what's included |
| `comparison` | The "at a glance" table, which stays easy to read on a phone |
| `pricingNote` / `customNote` | The exclusions and the custom-quotation message |
| `paymentStages` | The 50% / 50% split. The worked examples (₹1,999.50 and so on) are calculated from it |
| `foundingOffer.slotsRemaining` | **Set this to the real number of open slots** (3 → 0). At 0, the section shows "All founding slots taken" and hides its button. There are no countdowns and no invented sign-ups |

"Get started" on a package scrolls to the enquiry form and preselects that package. "Request a custom quote" preselects *Custom project*.

## Editing content

All copy, services, process steps and projects live in **`src/data/site.ts`**. `[Bracketed]` values such as the city, phone number and links are placeholders.

## Portfolio

The six projects (Kaavya, Monsoon Labs, Chai Republic, Orbit, Saaj, Jharokha) are **self-initiated concepts** and are labelled that way on every card and project page. Their imagery is generated as SVG in `src/components/art/ProjectArt.tsx`. To show real work, replace a project's data and swap `<ProjectArt>` for `<img>` elements.

## Enquiry form

The fields are full name, business name, email, phone (a 10-digit Indian mobile number), business category, selected package, project requirements and an optional message.

Until a backend is configured, the form shows a note saying it is **awaiting backend configuration**. After a valid submission it says plainly that the enquiry was **not sent**, and offers WhatsApp once that number is configured. It never shows a false "sent" message. To go live, set:

```
VITE_CONTACT_ENDPOINT=https://your-endpoint.example.com/enquiries
```

The form will POST `{ name, business, email, phone, category, pkg, packageLabel, requirements, message, sentAt }` as JSON to that address.
