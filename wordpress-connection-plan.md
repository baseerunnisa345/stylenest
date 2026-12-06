# StyleNest — WordPress Connection Plan

**Site:** StyleNest (Fashion — Women Hair, Hairstyles Women, Hairstyles Men, Nails, Wedding)
**Custom site code:** `fashion-site/` in GitHub (`baseerunnisa345/stylenest`), static HTML/CSS/JS, hosted on Vercel.
**Status:** No WordPress account, hosting, or domain has been connected yet. I did NOT log in anywhere. Every step below that needs a sign-in, a payment, or a DNS change is Elora's to do herself.

## The short answer

This custom site and WordPress do not have to be the same thing. Pick ONE of the three options below. Option A is the usual choice for a custom design; Option C is the usual choice if Elora wants to write in WordPress and keep this exact design.

## Option A — WordPress.org, self-hosted, custom theme (recommended for a custom design)

What it is: WordPress installed on Elora's own hosting, with this site's design rebuilt as a WordPress theme.

1. Elora buys hosting that supports WordPress (any shared host or a WordPress host) and a domain, or points the domain she already has at that host. She signs in herself.
2. She installs WordPress from the host's installer (usually one click) and logs in to the WordPress admin herself.
3. A developer (or Elora, with the theme files) rebuilds this design as a WordPress theme: `header.php`, `footer.php`, `index.php`, `single.php`, `category.php`, `style.css` (from `styles.css`), and the article template (numbered designs, takeaway, FAQ block, FAQPage schema).
4. Articles are then written in the WordPress editor. The admin page `dashboard/seo-admin.html` is no longer the publisher — WordPress is.
5. The Vercel static site is retired for the live domain once the WordPress site is live, or kept as a staging copy. Do NOT point the same domain at both at once.

Needs Elora: hosting purchase, domain, WordPress install and admin sign-in, theme rebuild (developer work).

## Option B — WordPress.com (hosted WordPress)

What it is: WordPress.com hosts the site; Elora picks a plan and a theme there.

1. Elora creates a WordPress.com account herself and picks a plan (a free plan cannot use a custom theme or a custom domain; a paid plan is needed for both).
2. She picks a theme close to this design, or uploads a custom theme on a plan that allows it, and adds her domain herself.
3. Articles are written in WordPress.com. The GitHub code in `fashion-site/` is NOT used live — it is only a design reference.
4. Pinterest pins point at the WordPress.com URLs, not the Vercel URLs.

Needs Elora: WordPress.com account, paid plan if she wants a custom domain/theme, domain connection. Simplest to run, least control over the exact design.

## Option C — Headless WordPress as the CMS, this site as the front end

What it is: WordPress holds the articles (a private CMS), and this custom site reads them through the WordPress REST API and shows them with this exact design.

1. Elora sets up a WordPress install somewhere (hosting she controls, or a free WordPress.com site used only as a CMS) and signs in herself.
2. She creates the 5 categories in WordPress (Women Hair, Hairstyles Women, Hairstyles Men, Nails, Wedding) and writes articles there, with one image per design.
3. A developer adds a small build step: fetch `https://<wordpress-site>/wp-json/wp/v2/posts`, generate the article HTML files in `posts/`, and update `sitemap.xml`, then push to GitHub so Vercel redeploys.
4. Pins still point at the Vercel domain. WordPress itself is never the public site, so its theme does not matter.

Needs Elora: WordPress install and sign-in, a developer for the API build step. Most moving parts, but keeps this exact design AND WordPress writing.

## What NOT to do

- Do not install WordPress on Vercel — Vercel hosts static sites and serverless functions, not WordPress with a database.
- Do not point the same domain at both the Vercel site and a WordPress site at the same time.
- Do not share a WordPress admin password or a hosting password with the agent. Elora signs in herself; the agent works from files and instructions only.

## Decision needed from Elora

1. Option A, B, or C?
2. Which domain will the fashion site live on? (Still `fashion.bonneannee2025gif.com` — not invented here.)
3. Does she already have WordPress hosting, or does she need to buy it?
