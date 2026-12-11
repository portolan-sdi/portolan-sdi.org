import { SITE_ORIGIN } from "./site";

// Metadata for the generated link preview cards. This module holds no JSX, so
// a page can import it without pulling `next/og` into its module graph.
// `src/lib/og-card.tsx` draws the card itself.

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/**
 * Absolute URL of a route's generated band card.
 *
 * The locale prefix is always present, even for the default locale. The
 * matcher in `src/proxy.ts` excludes every path that ends in
 * `opengraph-image` from the next-intl rewrite, so `/en/faq/opengraph-image`
 * is a route and the unprefixed `/faq/opengraph-image` is not.
 *
 * `route` is the page path under the locale, such as `/faq`. It defaults to
 * the home page.
 */
export function ogCardUrl(locale: string, route = ""): string {
  return `${SITE_ORIGIN}/${locale}${route}/opengraph-image`;
}

/**
 * The `images` value for a page's `openGraph` and `twitter` metadata, so the
 * card carries an alt text in the page's own locale.
 *
 * Next reads the `alt` export of an `opengraph-image` file one time for the
 * whole segment, so that alt cannot follow the locale. A page's own `images`
 * property outranks the file in the same segment and in a parent segment, so
 * each section page sets the translated alt here instead. The ordering is in
 * `node_modules/next/dist/docs/app/api-reference/file-conventions/metadata/opengraph-image.md`,
 * under "Precedence with metadata exports".
 *
 * An RTL card shows the Portolan wordmark in place of the headline, because
 * Satori reverses Arabic word runs. The alt still carries the translated
 * title, which is what a reader of the shared link needs.
 */
export function cardImages(locale: string, route: string, alt: string) {
  return [
    {
      url: ogCardUrl(locale, route),
      alt,
      width: OG_SIZE.width,
      height: OG_SIZE.height,
      type: OG_CONTENT_TYPE,
    },
  ];
}
