import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { BlogPostPage } from "@/components";
import { POSTS, fullTitle, getPost } from "@/lib/blog";
import { FEED_URL } from "@/lib/feed";
import { extractHeadings } from "@/lib/headings";
import { alternateLanguages, localeUrl } from "@/lib/site";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

// Every post prerenders. An unknown slug is a 404 rather than a runtime import
// of a file that does not exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

// Title and description come from the post registry, not from `messages/`,
// because posts are written in English only. The canonical override is needed
// for the same reason as on every other route: the locale layout canonicalizes
// the whole segment to `/`.
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const route = `/blog/${post.slug}`;
  const url = localeUrl(locale, route);
  // A document title cannot set two lines, so it carries both halves.
  const title = fullTitle(post);

  return {
    title,
    description: post.summary,
    alternates: {
      canonical: url,
      languages: alternateLanguages(route),
      // Feed readers find the blog feed from this link.
      types: { "application/rss+xml": FEED_URL },
    },
    openGraph: {
      type: "article",
      siteName: "Portolan",
      title,
      description: post.summary,
      url,
      locale,
      publishedTime: post.date,
      // A post's own picture replaces the site-wide card from the
      // opengraph-image route in the locale segment.
      images: [{ url: post.image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.summary,
      images: [{ url: post.image, alt: title }],
    },
  };
}

export default async function Post({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const post = getPost(slug);
  if (!post) notFound();

  const { default: Body } = await import(`@/content/blog/${slug}.mdx`);
  // `PostToc` lists the body's sections. The page prerenders, so this read
  // runs at build time.
  const sections = extractHeadings(
    await readFile(
      path.join(process.cwd(), "src/content/blog", `${slug}.mdx`),
      "utf8",
    ),
  );

  return (
    <BlogPostPage post={post} sections={sections}>
      <Body />
    </BlogPostPage>
  );
}
