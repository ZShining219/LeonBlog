import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ALL,
  articles,
  categories,
  featuredWorks,
  filterWorks,
  hasDemoContent,
  neighbors,
  works,
} from "./content.ts";
import { cvmData, eosData, focusDeckData, researchOsData, springPocketData, traceQrData } from "./projects.ts";

test("category filter returns matching works, and 全部 returns all", () => {
  assert.equal(filterWorks(ALL).length, works.length);
  assert.ok(works.length >= 6);
  for (const category of categories.filter((c) => c !== ALL)) {
    const result = filterWorks(category);
    assert.ok(result.length > 0);
    assert.ok(result.every((w) => w.category === category));
  }
  assert.equal(filterWorks("不存在的类别").length, 0);
});

test("categories are derived from data without duplicates", () => {
  assert.equal(categories[0], ALL);
  assert.equal(new Set(categories).size, categories.length);
});

test("all published works contain no demo flags", () => {
  assert.equal(featuredWorks.length, works.length);
  assert.equal(hasDemoContent, false);
});

test("works and articles have unique, URL-safe slugs and no external leak URLs", () => {
  for (const list of [works, articles]) {
    const slugs = list.map((item) => item.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const item of list) {
      assert.match(item.slug, /^[a-z0-9-]+$/);
      assert.equal(item.demo, false);
    }
  }
  const serialized = JSON.stringify({
    works,
    articles,
    springPocketData,
    cvmData,
    researchOsData,
    eosData,
    focusDeckData,
    traceQrData,
  });
  assert.ok(!/https?:\/\//i.test(serialized), "portfolio copy must not leak external URLs");
});

test("neighbors does not wrap around", () => {
  const { prev, next } = neighbors(works, works[0]);
  assert.equal(prev, undefined);
  assert.equal(next, works[1]);
  assert.equal(neighbors(works, works[works.length - 1]).next, undefined);
});
