# StyleNest — Fashion Website

**Site name:** StyleNest (selected by Elora on 2026-12-06)
**Domain:** fashion.bonneannee2025gif.com — replace this placeholder in `site-config.json`, `sitemap.xml`, `robots.txt`, and the HTML meta / canonical / Open Graph URLs.
**GitHub repo:** `baseerunnisa345/stylenest` — public, empty repo; Elora creates it herself and pushes this code to `main`.
**Niche:** Fashion — Women Hair, Hairstyles for Women, Hairstyles for Men, Nails, and Wedding. Numbered idea-list articles for Pinterest traffic (mostly US), evergreen first.

## Design sources (patterns only — no content copied)

1. **Daily Hair Vibes** — https://www.dailyhairvibes.com/pinterest-worthy-hairstyles/ — Quick list at the top, one portrait photo per style, short practical paragraphs, "Styling tips / Best suited for / Pro tip" blocks, FAQs at the end.
2. **Lovelyish** — https://www.lovelyish.com/20-pinterest-hairstyle-ideas-for-women/ — Numbered idea list, one photo per style, short paragraph per style, face-shape and occasion framing.
3. **HairVela** — https://hairvela.com/wedding-hair-ideas/ — Numbered wedding ideas, short punchy paragraphs, personal tone, grouped by occasion and theme.
4. **Belle De Couture** — https://www.belledecouture.com/trending-nail-inspo-on-pinterest-and-more/ — Trend intro, numbered trending list, detail cards (lasts for, shape, length, DIY friendly, best paired with), tips section.

Patterns applied here: quick list at the top of every article, one portrait photo per design, short practical paragraphs, a takeaway, 7 FAQs, sticky category nav, round topic chips, count badges, and a related-articles grid.

## Files (20)

- `index.html` — homepage: hero, 5 category cards, featured idea lists, search/filter, about
- `styles.css`, `script.js` — mobile nav, homepage search + category filter
- `categories/women-hair.html`, `categories/hairstyles-women.html`, `categories/hairstyles-men.html`, `categories/nails.html`, `categories/wedding.html`
- `posts/12-women-hairstyles-ideas.html` — SAMPLE, 12 designs, 7 FAQs
- `posts/12-wedding-hairstyles-ideas.html` — SAMPLE, 12 designs, 7 FAQs
- `dashboard/seo-admin.html` — publish form: validates title <60, meta <155, title count = design count, image count = design count, 7 FAQs at 40–60 words each. Download alone is NOT published.
- `public/assets/images/README.md` — real pipeline image rules
- `robots.txt`, `sitemap.xml`, `favicon.svg`, `vercel.json` (static, `cleanUrls: true`), `site-config.json`, `.gitignore`
- `wordpress-connection-plan.md` — how this GitHub custom site connects with WordPress (3 options)

## Run locally

```bash
cd fashion-site
python3 -m http.server 8000
# open http://localhost:8000/
```

## Deploy (Elora does the sign-in herself — the agent never logs in)

1. Create the public, empty repo under `baseerunnisa345` on GitHub, named `stylenest`, and push this code to the `main` branch.
2. Import the repo into Vercel (Framework: Other / static, Root `./`, no build command). Auto-deploy on push to `main`.
3. Add the custom domain in Vercel → Domains and set the DNS records Vercel shows at your registrar.
4. Verify live with curl: homepage HTTP 200, title/meta correct, sitemap and robots.txt reachable, article pages HTTP 200 with correct design counts.
5. Submit `https://fashion.bonneannee2025gif.com/sitemap.xml` in Google Search Console after DNS TXT verification.

## Publishing a new article

Images first (portrait, under 100 KB, checked full-frame + bottom 35%) → paste the article in `dashboard/seo-admin.html` → check 0 errors → generate the file → save it as `posts/<slug>.html` → add it to `sitemap.xml` → commit and push to `main` → live-verify before making any pins from it. Download alone is NOT published.
