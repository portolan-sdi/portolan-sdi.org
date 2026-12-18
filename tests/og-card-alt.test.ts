import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { routing } from "../src/i18n/routing";
import { SITE_ORIGIN } from "../src/lib/site";
import { cardImages, ogCardUrl } from "../src/lib/og-meta";

const root = path.resolve(import.meta.dirname, "..");

// Every page that shows the band card, with the `messages/` namespace that
// holds its title. This list mirrors the `opengraph-image.tsx` files under
// `src/app/[locale]/`. A tutorial page takes the tutorials card.
const SECTIONS = [
  { route: "/quickstart", namespace: "howItWorks" },
  { route: "/faq", namespace: "faq" },
  { route: "/registry", namespace: "registry" },
  { route: "/talks", namespace: "talks" },
  { route: "/blog", namespace: "blog" },
  { route: "/case-studies", namespace: "case-studies" },
  { route: "/tutorials", namespace: "tutorials" },
];

function messages(locale: string): Record<string, { meta?: { title?: string } }> {
  return JSON.parse(
    readFileSync(path.join(root, "messages", `${locale}.json`), "utf8"),
  );
}

// The matcher in src/proxy.ts keeps every opengraph-image path out of the
// next-intl rewrite, so the unprefixed /faq/opengraph-image has no route. The
// card URL carries the locale prefix for the default locale too.
test("the card URL carries the locale prefix", () => {
  assert.equal(
    ogCardUrl("en", "/faq"),
    `${SITE_ORIGIN}/en/faq/opengraph-image`,
  );
  assert.equal(ogCardUrl("ar"), `${SITE_ORIGIN}/ar/opengraph-image`);
  for (const locale of routing.locales) {
    assert.ok(
      ogCardUrl(locale, "/talks").startsWith(`${SITE_ORIGIN}/${locale}/`),
      `${locale} card URL is prefixed`,
    );
  }
});

for (const locale of routing.locales) {
  const m = messages(locale);

  for (const { route, namespace } of SECTIONS) {
    test(`${locale}${route} has a translated card alt`, () => {
      const title = m[namespace]?.meta?.title;
      assert.equal(
        typeof title,
        "string",
        `${namespace}.meta.title exists in messages/${locale}.json`,
      );
      assert.ok((title as string).length > 0, "the title is not empty");

      const [image] = cardImages(locale, route, title as string);
      assert.equal(image.url, `${SITE_ORIGIN}/${locale}${route}/opengraph-image`);
      assert.equal(image.alt, title);
      assert.equal(image.width, 1200);
      assert.equal(image.height, 630);
      assert.equal(image.type, "image/png");
    });
  }
}

// A section whose title is translated must not share one alt across locales,
// which is the bug this card metadata fixes.
test("a translated section alt changes with the locale", () => {
  const titles = routing.locales.map(
    (locale) => messages(locale)["faq"]?.meta?.title,
  );
  assert.equal(new Set(titles).size, routing.locales.length);
});
