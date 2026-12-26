import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
for (const route of [
  "",
  "scene",
  "shop",
  "contact",
  "about",
  "events",
  "thank-you",
  "faq",
]) {
  const html = readFileSync("out/" + route + "/index.html", "utf8");
  assert.match(html, /Slanted Culture/);
  assert.doesNotMatch(
    html,
    /\[Your City\]|email@email|Title [0-9]|Artwork\/Product/,
  );
  for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
    const path = decodeURI(url.split(/[?#]/)[0]);
    assert.ok(existsSync("out" + path), "Missing " + url + " in " + route);
  }
}
for (const name of [
  "meet",
  "frame0",
  "frame1",
  "frame2",
  "studio",
  "auto",
  "bike",
  "scene",
])
  assert.ok(existsSync("out/" + name + ".jpg"), name);
console.log("Static routes, links and assets OK");
