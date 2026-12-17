# Pulse Network: pulseofp3.org/news

The public news page (concept A, picked by Thomas Dec 11 2026). Built like the other public pages: a blank
Webflow page with two snippets (`webflow/`), and everything else served from this folder on GitHub Pages.

- `posts.json` is the content. Edit it, push, and the live page follows in about 10 minutes, with no rebuild
  and no Webflow publish. `"draft": true` hides a post unless the URL has `?preview=1`. `reads` are picks
  from in-app Reads; they link out to the original (the licences are no-derivatives, and a copy would
  compete with the original in Google).
- The order of the stories is set in P3 Studio's News tab (studio.pulseofp3.org/studio#/news, Dec 17 2026): the page
  reads `https://studio.pulseofp3.org/v1/news/order` (Worker p3-pathways). First = Featured, next four = the Latest
  rail, All stories follows. With no order saved, or no answer in 1.5 s, `"featured"` and `"latest"` in `posts.json`
  apply (`latest` = the rail's slugs; open slots fill with the newest stories).
- `news-src.js` + `news.css` are the page. `node news/build.mjs` writes `news-combined.js`, taking the nav,
  menu, footer and their CSS verbatim from `../index.html` (the homepage source, which carries the shared
  site-chrome nav) and appending `../p3-rail.js` (rail, wide nav, seasonal strip). Re-run after any
  site-chrome change, then bump `?v=` in `webflow/news-footer.html` and in Webflow.
- Articles open at `/news?p=<slug>` on the same Webflow page. The page sets the tab title, description
  and Article JSON-LD for Google (which runs scripts). LinkedIn does not run scripts, so a shared article
  link previews with the /news page's own title and image. Per-article LinkedIn previews need real HTML
  per article (a Webflow CMS template or a Worker), which is the planned next step.
- `preview.html` mimics a blank Webflow page for local checks (route the CDN URL to this folder).

## Article pages (/stories/<slug>)

LinkedIn and Slack do not run scripts, so an article shared as `/news?p=<slug>` previews with /news's own title and
image. Each published article therefore also gets a real page from the Webflow CMS collection **Pulse Network
Articles** (id `6b1c95078624df7de73e222a`, template page `6b1c95078624df7de73e2230`, URL `/stories/<slug>`).
The template's SEO title and description are bound to the item's "SEO title" and "Summary" fields, its head code
(`webflow/story-head.html`) sets the social image from "Social image", and its footer code
(`webflow/story-footer.html`) loads the same bundle, which draws the article from `posts.json`.

- `"articlePages": false` in `posts.json` keeps every article inside /news. Set it to `true` only after Thomas has
  published the site once with the template on it.
- To publish an article: set `"draft": false` in `posts.json`, add `og/<slug>.jpg` (1200 x 630), and create and
  publish the collection item with the same slug (name, seo-title = "<title> | Pulse Network", summary, category,
  published-date, social-image = the og URL). Publishing an item needs no site publish.
- A page and a collection cannot share a slug in Webflow, which is why articles are at /stories and not /news.
