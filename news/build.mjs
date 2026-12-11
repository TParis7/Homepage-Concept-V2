// Build news-combined.js for pulseofp3.org/news (Pulse Network).
// Chrome (nav, menu, footer and their CSS) is taken verbatim from ../index.html, the homepage source,
// which carries the shared nav from Website Folder/site-chrome/apply-nav.py. So /news always matches
// the other public pages: re-run this after any site-chrome change lands in the homepage.
// Usage: node news/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
const here = (p) => new URL(p, import.meta.url);
const CDN = "https://tparis7.github.io/Homepage-Concept-V2/news/";
const home = readFileSync(here("../index.html"), "utf8");
const body = home.match(/<body>([\s\S]*?)<\/body>/)[1];
function block(start, end) {
  const s = body.indexOf(start), e = body.indexOf(end, s);
  if (s < 0 || e < 0) throw new Error("not found: " + start);
  return body.slice(s, e);
}
const navHtml = block('<div class="p3-nav" id="p3nav">', "\n\n<!-- Mobile fullscreen overlay menu -->");
let ov = block('<div class="pp-mob-overlay" id="ppMobOverlay">', "<!-- ===== HERO");
ov = ov.slice(0, ov.lastIndexOf("</div>") + 6);
const footer = block('<footer class="p3-footer">', "</footer>") + "</footer>";
const chromeHtml = navHtml + "\n" + ov + "\n" + footer;
if (chromeHtml.includes("hp2-")) throw new Error("homepage-only class leaked into chrome");

// Chrome CSS: every rule (top level or inside @media) whose selectors are all nav/menu/footer ones.
const css = home.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/\/\*[\s\S]*?\*\//g, "");
const CH = /(\.p3-nav|\.pp-mob|\.p3-menu|\.p3-footer)/;
function rules(src) {
  const out = []; let i = 0;
  while (i < src.length) {
    const open = src.indexOf("{", i); if (open < 0) break;
    let depth = 1, j = open + 1;
    while (depth && j < src.length) { if (src[j] === "{") depth++; else if (src[j] === "}") depth--; j++; }
    out.push({ sel: src.slice(i, open).replace(/\/\*[\s\S]*?\*\//g, "").trim(), inner: src.slice(open + 1, j - 1) });
    i = j;
  }
  return out;
}
function keep(r) { const s = r.sel.split(",").map((x) => x.trim()).filter(Boolean); return s.length && s.every((x) => CH.test(x)); }
let chromeCss = "";
for (const r of rules(css)) {
  if (r.sel.startsWith("@keyframes")) { if (r.sel.includes("p3-menu")) chromeCss += `${r.sel} {${r.inner}}\n`; continue; }
  if (r.sel.startsWith("@media")) { const k = rules(r.inner).filter(keep); if (k.length) chromeCss += `${r.sel} {\n${k.map((x) => `  ${x.sel} {${x.inner}}`).join("\n")}\n}\n`; continue; }
  if (keep(r)) chromeCss += `${r.sel} {${r.inner}}\n`;
}
// live, the chrome inherits Webflow's body line-height; the standalone homepage pins it (same transform as the homepage build)
chromeCss = chromeCss.replace(/(\.p3-nav, \.pp-mob-overlay, \.p3-footer \{ font-family: '[^']+', sans-serif;) line-height: 30\.006px; \}/, "$1 }");
const pageCss = readFileSync(here("./news.css"), "utf8") + "\n" + chromeCss + `
/* Hide Webflow's native page content once ours is live; Intercom's launcher survives. */
body.nw-active > *:not(#nw-root):not(.p3-nav):not(.pp-mob-overlay):not(.p3-footer):not(#p3-season):not(script):not(style):not(link):not([id^="intercom"]):not([class^="intercom"]) { display: none !important; }
body.nw-active { background: #FAF8F6; }
`;
let js = readFileSync(here("./news-src.js"), "utf8")
  .replace("'__CDN__'", JSON.stringify(CDN))
  .replace("__CSS__", JSON.stringify(pageCss))
  .replace("__CHROME__", JSON.stringify(chromeHtml));
let rail = "";
try { rail = "\n/* p3-rail:start */\n" + readFileSync(here("../p3-rail.js"), "utf8").trimEnd() + "\n/* p3-rail:end */\n"; } catch {}
writeFileSync(here("./news-combined.js"), js + rail);
console.log(`news-combined.js written (${Math.round((js.length + rail.length) / 1024)} KB, chrome CSS ${chromeCss.split("\n").length} lines)`);
