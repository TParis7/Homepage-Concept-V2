# pulseofp3.org/where-are-you-now

The page behind the answer buttons in the "Where are you now?" email (past scholarship applicants). One blank Webflow
page with two snippets (`webflow/`); the rest is served from here.

- `?answer=in-school`, `starting-out` or `giving-back` picks the version. `&preview=1` adds the review switcher.
- Wording and the two switches are at the top of `page-src.js`: `MENTORS_OPEN` and `FORM_OPEN`.
- `FORM_OPEN` stays false until the Google Form "Share Your Story" accepts replies. Nothing is sent while it is false.
  Option texts in the code must match the form word for word.
- Calvin's story must be public before the page is used; until then his link only opens with `?preview=1`.
- Build: `node where-are-you-now/build.mjs`, then bump `?v=` in `webflow/wan-footer.html` and in Webflow.
