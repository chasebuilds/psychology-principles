// Checks the page ships all 20 principles, each with a live demo and both honest-use lines, and no em dashes.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const names = [...html.matchAll(/\{ name: "([^"]+)", g: "(Hook|Value|Urgency|Habit|Social)"/g)].map((m) => m[1]);
assert.equal(names.length, 20, `expected 20 principles, got ${names.length}`);
assert.equal(new Set(names).size, 20, "principle names must be unique");
assert.equal((html.match(/\n    ok: "/g) || []).length, 20, "every principle needs a 'Use it' line");
assert.equal((html.match(/ no: "/g) || []).length, 20, "every principle needs a 'Don't' line");
assert.equal((html.match(/wire\(/g) || []).length, 21, "every principle needs a wire() demo");
assert.ok(!html.includes("—"), "no em dashes");
console.log(`ok: ${names.length} principles`);
