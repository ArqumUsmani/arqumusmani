# Content still needed for the v2 site

The site is complete and builds without these. Each item below swaps a safe default for the real thing. Most are one-line changes.

## High impact

| What | Where it goes | Current state |
|---|---|---|
| **Booking link** (Cal.com / Calendly) | Set `NEXT_PUBLIC_CAL_URL` in Vercel env vars (or `calUrl` in `lib/site-config.ts`) | Every "Book a call" button opens a pre-filled email instead |
| **Internship details**: role + dates for Jetnetix and Edge On Solutions | `data/career.ts` → entry `internships` (`role`, `start`, `end`) | Shows "Early career" with a generic role |
| **Real metrics** you can stand behind (e.g. "% fewer clicks" on Enwage) | `content/work/<slug>.mdx` → `outcomes:` list (value + label) | Removed; case studies use qualitative impact only |
| **Updated résumé** | Replace `public/resume.pdf` | Existing PDF from the old site |
| **LinkedIn recommendations** (Testimonials) | LinkedIn → Settings & Privacy → Data privacy → **Get a copy of your data** → tick **Recommendations** → Request archive. Unzip the email download, then run `node scripts/import-linkedin-recommendations.mjs path/to/Recommendations_Received.csv` and push. Re-run whenever you get new ones. Optional by hand in `data/testimonials.json`: `linkedin` (their profile URL), `relationship` ("Managed Arqum directly"), `featured: true`, `hidden: true` | The Kind words section stays hidden until the file has an entry |

## From the December review

| What | How | Why |
|---|---|---|
| **Email on your own domain** (e.g. `hello@arqumusmani.com`) | The domain's DNS is at **Spaceship** and has no MX records yet. Either buy Spacemail there, or use a free forwarder (ImprovMX, or Zoho Mail's free plan for a real mailbox) and add the MX/TXT records it gives you in Spaceship's DNS. Send a test email, *then* change `email` in `lib/site-config.ts`. | The contact form sends to that address, so switching before mail works would lose messages. `arqamusmani@gmail.com` vs `arqumusmani` everywhere else gets mistyped. |
| **Jetnetix internship dates** (and role) | `data/career.ts` → entry `internships` | The timeline shows it without dates |
| **Real Hiiboo screens** (web + mobile app) | Share the Figma link and I can export frames into `public/work/hiiboo/`, or drop PNGs there | Hiiboo now leads Selected Work; real screens make it the full case study. (The public site at hiibo.app is the marketing site, not the app you designed, so it isn't used.) |
| **Redacted NDA screens** (optional) | Export frames with client names, logos and data blurred; add them to `public/work/<slug>/` | Each NDA case study now has a flow diagram and a before/after drawn from its own text; real redacted screens would add to them |
| **MillionCircuits repo description** | GitHub → the repo → About → Description: `MillionCircuits — An IT hardware sales and dropshipping company` | Fixes "A IT" and gives the card a proper title |

## Recent projects (automatic, from GitHub)

Nothing to do per project. A **public** repo appears in Recent projects (newest first, up to 6) once its **About → Website** is set. GitHub re-checks every 15 minutes.

- **Title and description:** write the repo's About description as `Title — what it is` (an em dash or `|` between them). With no separator, the whole description is the blurb and the title is the repo name, tidied (`Laundry-Co` → "Laundry Co").
- **No website but want it shown?** Add the topic `portfolio`. **Hide one?** Add the topic `portfolio-hide`. Forks, archived repos and this site's own repo are skipped.
- **Optional:** set `GITHUB_TOKEN` in Vercel env vars (a fine-grained token with *no* permissions; public read only) to lift GitHub's 60-requests-an-hour limit. Without it, a rate-limited refresh just keeps the last good list.
- Right now `Laundry-Co` and `Waffiq-Superstores` show, without descriptions; add them in each repo's About panel. `techventics` will appear once its Website is set.

## Visuals

- **3D character in the hero.** Done: `design-assets/character/source.jpg`
  (the Gemini render) is rigged into layers in `public/character/`. To swap in
  a new render on a light, plain background (same pose), save it over
  `source.jpg` and run:
  `node scripts/cutout-character.mjs && node scripts/make-character-rig.mjs`.
  A different pose needs the arm and eye coordinates at the top of
  `scripts/make-character-rig.mjs` updated.

| What | Where it goes |
|---|---|
| Redesigned project frames (2–4 per case study) | `public/work/<slug>/` → list them under `gallery:` in the MDX frontmatter. Replace `cover.svg` with `cover.webp` and update `cover:` if you want a real cover. |
| Photos for "Beyond the screen": gaming setup, a cat, your bike, travel | `public/interests/<id>.jpg` (4:5, ~1200px tall) → set `photo: "/interests/<id>.jpg"` in `data/about.ts` → `INTERESTS` |
| MaxFoster Global certificate (image) and Women in Tech video link | `data/about.ts` → `RECOGNITION` (add an `href`) |

The NDA-safe cover illustrations are generated by `node scripts/generate-covers.mjs`. Edit and re-run it to change them.

## Please check (written from your brief; edit freely)

- **Years on the flagship cards**: Engro (2020), CDC (2020) and Byco (2021) use a best-guess `year` inside 2019–2021. It's only used for sorting and SEO; the page shows "2019 — 2021".
- **"Recent" projects** (Techventics, Laundry & Co, Wafiq): add real years in `data/projects.ts` if you'd like them shown.
- **Interest captions** in `data/about.ts` (`INTERESTS[].line`) are written in your voice. Make them yours.
- **"What you get" promises** in `components/home/WorkWithMe.tsx` and the engagement cards in `data/about.ts`.
- **Response time** ("two business days") on the contact section/page.
- **Instagram / Dribbble handles** in `lib/site-config.ts` → `social`.

## Launching the blog

1. Write posts in `content/blog/*.mdx` (see the draft there). Preview at `/blog` with `npm run dev`.
2. Set `published: true` on posts that are ready.
3. Set `features.blog: true` in `lib/site-config.ts`. The blog then appears in the sitemap, is crawlable, and its routes go live. Add a nav link in `lib/nav.ts` if you want one.

## 3D character prompt

Transform the person in the attached photo into a polished, stylized 3D
cartoon character. Keep the face fully recognizable: same beard, glasses and
swept-back hairstyle. Exaggerate proportions slightly: a slightly elongated
head, large expressive eyelids and soft rounded forms. Use a glossy,
plastic-like skin surface with smooth gradients and subtle specular
highlights. Dress him in a plain black polo shirt. Head-and-shoulders
framing, facing the camera, centred. Light with soft studio lighting and a
gentle teal rim light for separation. Transparent background (no backdrop,
no shadow on the ground). The result should feel clean, high-end and
Pixar-inspired: a smooth, professional 3D render with minimal surface noise.
