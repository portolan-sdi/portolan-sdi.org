import assert from "node:assert/strict";
import test from "node:test";
import { pickKeys } from "../src/lib/pick-keys";

test("pickKeys keeps the named keys in order and skips missing ones", () => {
  const doc = { links: [], type: "Catalog", title: "T", extra: 1 };
  assert.deepEqual(Object.keys(pickKeys(doc, ["type", "title", "missing", "links"])), ["type", "title", "links"]);
});
