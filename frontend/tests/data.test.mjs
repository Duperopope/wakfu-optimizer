import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

function request(file) {
  const url = new URL("/api/data", process.env.TEST_URL || "http://127.0.0.1:35481");
  url.searchParams.set("file", file);
  return fetch(url, { signal: AbortSignal.timeout(15000), redirect: "error" });
}

test("a fresh clone serves the packaged item list", async () => {
  const expected = JSON.parse(await readFile("public/data/all_items.json", "utf8"));
  assert.ok(Array.isArray(expected) && expected.length > 0);
  const items = await request("all_items.json");
  assert.equal(items.status, 200);
  assert.deepEqual(await items.json(), expected);
});

test("unknown and invalid files produce distinct errors", async () => {
  assert.equal((await request("missing_fixture.json")).status, 404);
  assert.equal((await request("invalid/name.json")).status, 400);
});
