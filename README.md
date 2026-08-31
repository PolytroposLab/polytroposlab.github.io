# Polytropos Lab — Website

The lab's home port. Hand-written static HTML/CSS/JS — no build step, no
frameworks, no analytics. Everything renders from these files as-is.

## Structure

| File | Surface | Light |
|---|---|---|
| `index.html` | The harbor — fleet, workshop film, oath, elsewhere | Day |
| `cyclops.html` | Cyclops landing page (eye follows the pointer) | Day |
| `ariadne.html` | Ariadne landing page (the clew and its thread) | Day |
| `privacy-policy.html` | Redirect shim — the URL the store listings point at | — |
| `voyage.html` | The persona + the nautical chart of shipped work | Dusk |
| `stoa.html` | Philosophy entries — decisions paired with Stoic lines | Dusk |
| `log.html` | Ship's log (changelog as voyage entries) | Dusk |
| `now.html` | "At sea" — what's being built right now | Day |
| `privacy.html` | Privacy policy (site + Cyclops, EN/TR) | Day |
| `404.html` | "This isn't Ithaca." | Dusk |
| `night.html` | Hidden. Footer link appears 00:00–05:00 local time | Night |
| `feed.xml` | RSS for Stoa + Ship's Log (update by hand per entry) | — |
| `assets/site.css` | Both themes; dusk = `<body class="dusk">` | — |
| `assets/site.js` | Star intro, meander progress, night link, the eye | — |
| `assets/print.css` | The Stoa, typeset for paper | — |

Signature moments: the star-map opening (index — the emblem drawn as a
constellation, skipped for reduced-motion and repeat visits), the two-light
system (day workshop / dusk porch), the meander scroll-progress bar, and the
Cyclops eye that watches the pointer.

## Live-state notes (updated 31 Aug 2026)

1. Store URLs are real (Cyclops `kmiemmjpanjkghmpogodpjoondbkjeoj`, Ariadne
   `bdmmmfebngcaakohjnklkfkleglljjhj`); no `data-todo` placeholders remain.
2. The domain everywhere is `https://polytroposlab.github.io`. If a custom
   domain arrives later, search-replace it in every page's canonical/og,
   plus `feed.xml`, `sitemap.xml`, `robots.txt`, and add a CNAME file.
3. `privacy-policy.html` must keep existing at that exact URL — both store
   listings link to it. It redirects to `privacy.html`.
4. `links.html` and its assets (`links-bg.jpg`, `odysseus-avatar.jpg`,
   `workshop-poster.jpg`, `workshop-web.mp4`, root `emblem.png`) live only in
   the published repo — preserve them when pushing this folder.
5. The workshop film embed is click-to-play: local poster, then
   `youtube-nocookie.com` (video `Ny-RTdt4Lo0`). Disclosed in the privacy
   policy.

## Publishing on GitHub Pages

1. Create a repo (e.g. `PolytroposLab/polytroposlab.github.io`, or any repo
   with Pages enabled on the `main` branch, root folder).
2. Copy these files to the repo root, commit, push.
3. Repo → Settings → Pages → confirm the branch/folder. The site is live at
   `https://<name>.github.io/` within a minute.
4. Custom domain: add a file named `CNAME` containing exactly
   `polytroposlab.com`, then at your DNS provider point the domain at GitHub
   Pages (apex `A` records: 185.199.108.153 / .109. / .110. / .111.153, plus a
   `www` CNAME to `<name>.github.io`). Back in Settings → Pages, enter the
   domain and tick **Enforce HTTPS** once the certificate is issued.
5. `404.html` at the root is picked up by GitHub Pages automatically.

## Maintenance rituals

- **New product:** one card in index.html's fleet + a new `<name>.html` page
  (copy cyclops.html's skeleton) + an island on voyage.html's chart + a log
  entry + a feed item + a line in sitemap.xml.
- **New Stoa entry:** an `<article class="stoa-entry" id="...">` in stoa.html
  + an item in feed.xml.
- **Now page:** update by hand; say "In harbor" honestly when idle.
- The Cinzel display font loads from Google Fonts (the site's only third-party
  request, disclosed in the privacy policy). To remove it entirely, self-host
  the three woff2 files (Cinzel 400/600/700, latin) in `assets/fonts/` with
  `@font-face` rules and drop the two `fonts.g*` lines from each page's head.
