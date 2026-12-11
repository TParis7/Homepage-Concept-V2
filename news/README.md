# Pulse Network: pulseofp3.org/news

The public news page (concept A, picked by Thomas Dec 11 2026). Built like the other public pages: a blank
Webflow page with two snippets (`webflow/`), and everything else served from this folder on GitHub Pages.

- `posts.json` is the content. Edit it, push, and the live page follows in about 10 minutes, with no rebuild
  and no Webflow publish. `"draft": true` hides a post unless the URL has `?preview=1`. `reads` are picks
  from in-app Reads; they link out to the original (the licences are no-derivatives, and a copy would
  compete with the original in Google).
- `news-src.js` + `news.css` are the page. `node news/build.mjs` writes `news-combined.js`, taking the nav,
  menu, footer and their CSS verbatim from `../index.html` (the homepage source, which carries the shared
  site-chrome nav) and appending `../p3-rail.js` (rail, wide nav, seasonal strip). Re-run after any
  site-chrome change, then bump `?v=` in `webflow/news-footer.html` and in Webflow.
- Articles open at `/news?p=<slug>` on the same Webflow page. The page sets the tab title, description
  and Article JSON-LD for Google (which runs scripts). LinkedIn does not run scripts, so a shared article
  link previews with the /news page's own title and image. Per-article LinkedIn previews need real HTML
  per article (a Webflow CMS template or a Worker), which is the planned next step.
- `preview.html` mimics a blank Webflow page for local checks (route the CDN URL to this folder).
