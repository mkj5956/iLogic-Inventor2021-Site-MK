"use strict";

const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const docs = join(__dirname, "..", "docs");
const scope = { window: {} };
vm.runInNewContext(readFileSync(join(docs, "catalog.js"), "utf8"), scope);
const { rules, groups } = scope.window.mkCatalog;
const ids = new Set();
const risks = new Set(["low", "medium", "high", "unknown", "info"]);

function checkLink({ label, url }) {
  assert(label && url);
  if (!url.startsWith("https://")) {
    assert(/^[a-z][a-z0-9.-]*\.html$/.test(url) && existsSync(join(docs, url)), url);
  }
}

for (const rule of rules) {
  assert(/^[a-z][a-z0-9-]+$/.test(rule.id) && !ids.has(rule.id), rule.id);
  ids.add(rule.id);
  assert(rule.title && rule.category && rule.summary && rule.compatibility && rule.review && rule.license && rule.impact, rule.id);
  assert(risks.has(rule.risk) && rule.sources.length, rule.id);
  for (const source of rule.sources) checkLink(source);
  if (rule.code) {
    assert(/^rules\/[a-z0-9-]+\.iLogicVb$/.test(rule.code), rule.code);
    assert(existsSync(join(docs, rule.code)) && existsSync(join(docs, rule.notice)), rule.id);
    assert(rule.license.includes("0BSD") || rule.license.includes("MIT"), rule.id);
  }
  if (rule.runtime?.verified) assert(rule.runtime.detail && rule.code, rule.id);
}
for (const group of groups) for (const source of group.links) checkLink(source);
const clint = groups.find((group) => group.title.includes("Clint Brown")).links;
assert.equal(clint.length, 25);
assert.equal(new Set(clint.map(({ url }) => url)).size, 25);
for (const { url } of clint) assert(rules.some((rule) => rule.sources.some((source) => source.url === url)), url);
assert.equal(groups.find((group) => group.title === "GitHub 소스 저장소").links.length, 10);
console.log(JSON.stringify({ entries: rules.length, downloads: rules.filter((r) => r.code).length, executed: rules.filter((r) => r.runtime?.verified).length }));
