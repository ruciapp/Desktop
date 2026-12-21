import assert from "node:assert";
import { readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const css = readFileSync("style.css", "utf8");

// R-02: no em dash anywhere in output
assert.ok(!html.includes("\u2014"), "em dash in html");
assert.ok(!css.includes("\u2014"), "em dash in css");

// R-39: landmarks, one h1, lang, title, no zoom block
assert.ok(html.includes('<html lang="id">'), "lang");
assert.ok((html.match(/<h1/g) || []).length === 1, "one h1");
assert.ok(html.includes("<main"), "main landmark");
assert.ok(html.includes("<header"), "header landmark");
assert.ok(html.includes("<footer"), "footer landmark");
assert.ok(!html.includes("user-scalable=no"), "zoom blocked");
assert.ok(html.includes("skip-link"), "skip link");

// R-24/R-26: every nav/cta href points to something real
const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
for (const h of hrefs) {
  if (h.startsWith("#")) {
    assert.ok(html.includes(`id="${h.slice(1)}"`), `dead anchor ${h}`);
  } else if (h.endsWith(".exe")) {
    assert.ok(h.startsWith("downloads/"), `exe link outside downloads: ${h}`);
  }
}
assert.ok(!hrefs.includes("#"), "placeholder href");

// R-03: mobile media queries exist, fluid type used
assert.ok(css.includes("@media (max-width: 640px)"), "mobile breakpoint");
assert.ok(css.includes("clamp("), "fluid type");
assert.ok(css.includes("prefers-reduced-motion"), "reduced motion");
assert.ok(css.includes(":focus-visible"), "focus style");
assert.ok(!css.includes("outline: none"), "focus removed");

// R-17/R-18: no invented stats or testimonials
assert.ok(!/testimoni/i.test(html), "testimonials");
assert.ok(!/\d+\+?\s*(users|pengguna|unduhan|downloads)/i.test(html), "fake stat");

// R-16/R-15: no buzzwords, no generic CTA
assert.ok(!/(seamless|cutting.edge|revolutionary|get started|learn more)/i.test(html), "buzzword/CTA");

// Contrast: maroon #7a1f2b on white must pass AA normal text
function lum(hex) {
  const c = hex.replace("#", "").match(/.{2}/g).map((x) => parseInt(x, 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function ratio(a, b) {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
assert.ok(ratio("#7a1f2b", "#ffffff") >= 4.5, "maroon on white AA");
assert.ok(ratio("#ffffff", "#7a1f2b") >= 4.5, "white on maroon AA");
assert.ok(ratio("#4b5563", "#f6f3ec") >= 4.5, "ink-soft on paper AA");
assert.ok(ratio("#4b5563", "#ffffff") >= 4.5, "ink-soft on white AA");
assert.ok(ratio("#b98a2f", "#7a1f2b") >= 3, "gold accent non-text on maroon");

console.log("semua cek lolos");
