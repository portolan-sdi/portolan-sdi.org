import assert from "node:assert/strict";
import test from "node:test";
import { buildIndex, dedupeCoverage } from "../src/lib/collection-points";
import type { CoverageBboxes } from "../src/lib/catalogs";

test("the explorer gives each catalog bbox one vote", () => {
  const duplicate = [4, 50, 5, 51] as const;
  const data: CoverageBboxes = {
    generated: "2026-08-27T12:00:00Z",
    catalogs: [
      {
        id: "example",
        collection_count: 3,
        collections: [
          { id: "first", title: "First", bbox: [...duplicate] },
          { id: "copy", title: "Copy", bbox: [...duplicate] },
          { id: "remote", title: "Remote", bbox: [40, -20, 41, -19] },
        ],
      },
    ],
  };

  const unique = dedupeCoverage(data);
  const index = buildIndex(data);

  assert.equal(data.catalogs[0].collections.length, 3, "the input stays unchanged");
  assert.equal(unique.catalogs[0].collections.length, 2);
  assert.equal(index.catalogs[0].collections.length, 2);
  assert.equal(index.points.length, 2);
  assert.deepEqual(index.points[0].titles, ["First"]);
});
