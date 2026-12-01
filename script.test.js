const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const test = require("node:test");
const vm = require("node:vm");

const context = { window: {} };
vm.runInNewContext(readFileSync("script.js", "utf8"), context);

test("search matches episode names and summaries without case sensitivity", () => {
  const matches = context.matchesEpisodeSearch;
  assert.equal(matches("Winter Is Coming", "A lord travels north.", "WINTER"), true);
  assert.equal(matches("Winter Is Coming", "A lord travels north.", "NORTH"), true);
  assert.equal(matches("Winter Is Coming", "A lord travels north.", "summer"), false);
});

test("an empty search matches every episode", () => {
  assert.equal(context.matchesEpisodeSearch("Winter Is Coming", "", ""), true);
});
