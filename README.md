# Piousios Production — website

Luxury multi-page website for Piousios Production — Fashion, Modelling & Talent Management Agency, Delhi.
Designed & developed by **Alfa Solution**.

Plain HTML/CSS/JS — no build step, no database. Upload the whole folder to any host
(Hostinger, Netlify, Vercel, cPanel…) and it works.

## Files
| File | What it is |
|---|---|
| `index.html`, `about.html`, `services.html`, `models.html`, `events.html`, `gallery.html`, `collaborations.html`, `join.html`, `contact.html` | The 9 main pages from the brief |
| `production.html`, `careers.html`, `testimonials.html`, `blog.html`, `faq.html` | Extra pages (photoshoot booking, castings & jobs, reviews, news, FAQ) |
| `model.html`, `designer.html`, `post.html` | Detail pages, opened as `model.html#aanya-mehra` |
| `assets/js/data.js` | **All content** — brand details, models, designers, events, jobs, gallery, blog, FAQ, Hindi strings |
| `assets/js/app.js` | Renders the pages, forms, lightbox, countdowns, filters, language toggle |
| `assets/css/style.css` | All styling (black #0B0B0B, ivory #F7F3EC, gold #C9A86A) |
| `admin.html` | No-code admin panel |
| `sitemap.xml`, `robots.txt` | SEO |
| `tools/fetch-images.sh` | Downloads all photos as WebP for self-hosting |

## Before launch — fill in
Open `admin.html` → **Launch checklist** (default passcode `piousios2026` — change it), or edit `config` in `assets/js/data.js`.
Already filled: phone/WhatsApp, email, Delhi, Instagram, Google Maps link, logo.
Still needed: street address (optional), founder name/photo/quote,
YouTube, Facebook, Alfa Solution link (`creditUrl`), real stats, real testimonials, partner logos,
past show names and milestones.

Also replace `https://www.piousiosproduction.com` with the real domain in `config.siteUrl`,
`sitemap.xml`, `robots.txt` and the `<link rel="canonical">` / `og:url` tags of each page.

## Sample content
The 8 female + 8 male models, 8 designers, events, jobs, castings, milestones and some blog posts
are **samples** and show a small "Sample" tag on the site. The model and designer photos are free
stock photos from Pexels (Pexels licence) of real people who are **not** affiliated with Piousios —
replace each with your real models (with their consent and photos) before or soon after launch:
Admin → Models → **Replace** clears the profile so you can fill in the real one.
Testimonials are intentionally left empty (never publish invented reviews).

## Forms → email + WhatsApp
Every form shows a thank-you message with a one-tap **Send on WhatsApp** button (pre-filled message to +91 85869 41749).
To also receive every form **by email** (including photo uploads):
1. Create a free access key at web3forms.com using the agency email.
2. In data.js set `formEndpoint: "https://api.web3forms.com/submit"` and `formAccessKey: "<your key>"`.
(File attachments need a Web3Forms Pro plan; otherwise applicants attach photos in WhatsApp.)

## Payments (Razorpay)
Set `razorpayKey: "rzp_live_…"`. "Buy Entry Pass" then opens Razorpay Checkout for the event's `price`.
For production, Razorpay recommends creating an Order on a server and verifying the payment
signature — ask Alfa Solution to add a small serverless function for that. Without a key,
"Buy Entry Pass" collects a reservation via WhatsApp.

## Logo
`assets/img/logo-140.webp` (header), `logo-420.webp` (loader, footer, hero), `icon-*.png` (favicons). Replace these files to update the logo everywhere.

## Photos & speed
Images are lazy-loaded, responsive (`srcset`) and compressed. To self-host them as WebP:
`bash tools/fetch-images.sh` then set `imageMode: "local"`. Add your own photos to `assets/img/`
and type the path (e.g. `assets/img/riya-1.webp`) in the admin panel.

Hero video: put an .mp4 in `assets/video/` and set `heroVideo: "assets/video/hero.mp4"`.

## Admin panel — how publishing works
The admin saves edits **in that browser** so you can preview them. To publish for everyone,
go to **Publish / export → Download data.js** and upload it over `assets/js/data.js`.
If the team needs several people editing live without uploading files, move content to a
headless CMS (e.g. Decap CMS on Netlify) — data.js is already structured for it.

## Instagram posts
The homepage and Gallery page show real Instagram posts (official Instagram embeds). To add or change
posts: admin → **Instagram posts** → Add new, and paste the post or reel link (Instagram → ⋯ → Copy link).
No widget or API key needed. Want a fully automatic feed instead? Use a widget such as Behold or Elfsight.

## Hindi
The हिं button switches navigation, buttons and key headings to Hindi. Add more strings in `data.js → hi`.
