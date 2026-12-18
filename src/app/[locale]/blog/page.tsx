import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BlogIndexPage } from "@/components";
import { POSTS } from "@/lib/blog";
import { proseText, readingMinutes } from "@/lib/reading-time";
import { FEED_URL } from "@/lib/feed";
import { alternateLanguages, localeUrl } from "@/lib/site";
import { cardImages } from "@/lib/og-meta";

const ROUTE = "/blog";

interface PageProps {
  params: Promise<{ locale: string }>;
}

// The locale layout sets a canonical of the home page for the whole segment,
// so a route that does not override it declares itself a duplicate of `/`.
// Title and description come from this page's own namespace for the same
// reason.
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog.meta" });
  const title = t("title");
  const description = t("description");
  const url = localeUrl(locale, ROUTE);
  // The band card for this section, with its alt in this locale.
  const images = cardImages(locale, ROUTE, title);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: alternateLanguages(ROUTE),
      // Feed readers find the blog feed from this link.
      types: { "application/rss+xml": FEED_URL },
    },
    openGraph: {
      type: "website",
      siteName: "Portolan",
      title,
      description,
      url,
      locale,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function Blog({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Each row shows a reading time, and the search reads the text of each
  // post. Both come from the MDX source, which this route reads when the
  // page is built.
  const sources = await Promise.all(
    POSTS.map(async (post) => [
      post.slug,
      await readFile(
        path.join(process.cwd(), "src/content/blog", `${post.slug}.mdx`),
        "utf8",
      ),
    ]),
  );
  const minutes = Object.fromEntries(
    sources.map(([slug, source]) => [slug, readingMinutes(source)]),
  );
  const text = Object.fromEntries(
    sources.map(([slug, source]) => [slug, proseText(source)]),
  );

  return <BlogIndexPage readingMinutes={minutes} searchText={text} />;
}
