import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { POSTS } from "../src/lib/blog";

const root = path.resolve(import.meta.dirname, "..");

for (const post of POSTS) {
  test(`${post.slug} has a link preview image file`, () => {
    assert.ok(post.image.startsWith("/"), "image is a path under public/");
    assert.ok(
      existsSync(path.join(root, "public", post.image)),
      `public${post.image} exists`,
    );
  });
}
