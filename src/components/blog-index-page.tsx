"use client";

import { useMemo, useSyncExternalStore } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Ltr } from "./ui";
import { POSTS, POST_TAGS, type PostTag } from "@/lib/blog";
import { FEED_PATH } from "@/lib/feed";
import { TUTORIALS } from "@/lib/tutorials";
import { CASE_STUDIES } from "@/lib/case-studies";
import { PageHero } from "./page-hero";
import { SiteShell } from "./site-rail";

// The index for the blog and for tutorials.
//
// Every section is a list of rows with rules between them. Each row shows the
// title and the summary, then a line with the date, the byline, and the
// reading time. On the blog a second line lists the tags of the post. A blog post
// with no author is by "The Portolan team". Tutorials carry no author.
//
// The blog has a search box, an author filter, and a type filter above the
// list. The search matches every word of the query against the title, the
// summary, the byline, the tag, and the text of the post. The filters live in
// the URL query (?q=, ?author=, ?tag=), so a filtered list can be linked.
//
// Titles and summaries come from src/lib/blog.ts and src/lib/tutorials.ts, not
// from messages/, because both are written in English only. Everything else on
// this page is translated.
//
// The section picks the list, the route prefix, and the
// message namespace for the page title and intro. Only the blog has a feed.

export type ArticleSection = "blog" | "tutorials" | "case-studies";

/** Each section's entries, newest first. The post page reads its neighbors here. */
export const ENTRIES = { blog: POSTS, tutorials: TUTORIALS, "case-studies": CASE_STUDIES };

interface BlogIndexPageProps {
  section?: ArticleSection;
  /** Reading time of each blog post in minutes, by slug. The route counts it. */
  readingMinutes?: Record<string, number>;
  /** The text of each blog post, by slug, for the search. The route reads it. */
  searchText?: Record<string, string>;
}

/** The author filter value for a post by the whole project. */
const TEAM = "team";

/** Fired after the filters rewrite the URL, so the list reads it again. */
const FILTER_EVENT = "blog-filters";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(FILTER_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(FILTER_EVENT, onChange);
  };
}

/** Set or clear one filter in the URL query. */
function setFilter(name: "q" | "author" | "tag", value: string) {
  const params = new URLSearchParams(window.location.search);
  if (value) params.set(name, value);
  else params.delete(name);
  const search = params.toString();
  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}${search ? `?${search}` : ""}`,
  );
  window.dispatchEvent(new Event(FILTER_EVENT));
}

function clearFilters() {
  window.history.replaceState(null, "", window.location.pathname);
  window.dispatchEvent(new Event(FILTER_EVENT));
}

const FIELD =
  "h-11 w-full border border-p-line bg-p-paper px-4 text-body text-p-ink transition-colors placeholder:text-p-ink-3 focus:border-p-primary focus:outline-none";

export function BlogIndexPage({
  section = "blog",
  readingMinutes = {},
  searchText = {},
}: BlogIndexPageProps) {
  const t = useTranslations(section);
  // The byline word and the feed label are shared with the blog.
  const tBlog = useTranslations("blog");
  const format = useFormatter();

  // The URL query holds the filters. The server has no query, so it renders
  // the whole list, and the filters apply once the page hydrates.
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const query = params.get("q") ?? "";
  const author = params.get("author") ?? "";
  const tagParam = params.get("tag");
  const tag: PostTag | "" = POST_TAGS.includes(tagParam as PostTag)
    ? (tagParam as PostTag)
    : "";

  const authors = useMemo(
    () => [...new Set(POSTS.map((post) => post.author ?? TEAM))],
    [],
  );

  const posts = useMemo(() => {
    const words = query.toLocaleLowerCase().split(/\s+/).filter(Boolean);
    return POSTS.filter((post) => {
      if (author && (post.author ?? TEAM) !== author) return false;
      if (tag && !post.tags.includes(tag)) return false;
      if (!words.length) return true;
      const haystack = [
        post.title,
        post.summary,
        post.author ?? tBlog("team"),
        ...post.tags.map((name) => tBlog(`tags.${name}`)),
        searchText[post.slug] ?? "",
      ]
        .join(" ")
        .toLocaleLowerCase();
      return words.every((word) => haystack.includes(word));
    });
  }, [query, author, tag, searchText, tBlog]);

  const entries = section === "blog" ? posts : ENTRIES[section];
  const filtered = Boolean(query || author || tag);

  return (
    <SiteShell>
      <PageHero title={t("title")}>
        {/* The title says what the page is, so the header has no lead
            paragraph. */}
        {/* A plain anchor, not the locale Link. The feed is English only and
            lives at one unprefixed path in every locale. */}
        {section === "blog" && (
          <a
            href={FEED_PATH}
            type="application/rss+xml"
            className="mt-5 inline-flex items-center gap-2 text-small text-p-ink-3 transition-colors hover:text-p-primary"
          >
            {/* The feed mark, drawn square to match the site's corners: a
                square source and two arcs with butt caps. It takes the link
                color and is decorative, so the label carries the meaning. */}
            <svg
              viewBox="0 0 16 16"
              className="h-[1em] w-[1em] shrink-0"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="butt"
            >
              <rect x="1" y="12" width="3" height="3" fill="currentColor" stroke="none" />
              <path d="M2.25 7.25a6.5 6.5 0 0 1 6.5 6.5" />
              <path d="M2.25 2.25a11.5 11.5 0 0 1 11.5 11.5" />
            </svg>
            <span className="underline underline-offset-4">{tBlog("feed")}</span>
          </a>
        )}
      </PageHero>

      <section className="px-[var(--p-pad-section-x)] pb-[var(--p-pad-section-y)] pt-[clamp(28px,3.5vw,48px)]">
        <div className="mx-auto max-w-[1240px]">
          {section === "blog" && (
            <div role="search" aria-label={tBlog("filters.label")} className="mb-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-end">
                <label className="block min-w-0 md:flex-1">
                  <span className="block text-small text-p-ink-3">
                    {tBlog("filters.search")}
                  </span>
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setFilter("q", event.target.value)}
                    placeholder={tBlog("filters.searchPlaceholder")}
                    className={`mt-2 ${FIELD}`}
                  />
                </label>
                <label className="block md:w-56">
                  <span className="block text-small text-p-ink-3">
                    {tBlog("filters.author")}
                  </span>
                  <select
                    value={author}
                    onChange={(event) => setFilter("author", event.target.value)}
                    className={`mt-2 ${FIELD}`}
                  >
                    <option value="">{tBlog("filters.anyAuthor")}</option>
                    {authors.map((name) => (
                      <option key={name} value={name}>
                        {name === TEAM ? tBlog("team") : name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block md:w-48">
                  <span className="block text-small text-p-ink-3">
                    {tBlog("filters.tag")}
                  </span>
                  <select
                    value={tag}
                    onChange={(event) => setFilter("tag", event.target.value)}
                    className={`mt-2 ${FIELD}`}
                  >
                    <option value="">{tBlog("filters.anyTag")}</option>
                    {POST_TAGS.map((name) => (
                      <option key={name} value={name}>
                        {tBlog(`tags.${name}`)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <p aria-live="polite" className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-small text-p-ink-3">
                <span>
                  {tBlog("filters.count", { shown: posts.length, total: POSTS.length })}
                </span>
                {filtered && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="cursor-pointer text-p-ink underline underline-offset-4 transition-colors hover:text-p-primary"
                  >
                    {tBlog("filters.clear")}
                  </button>
                )}
              </p>
            </div>
          )}

          {section === "blog" && posts.length === 0 && (
            <p className="border-t border-p-line py-8 text-body text-p-ink-2">
              {tBlog("filters.none")}
            </p>
          )}

          <div className={entries.length ? "border-t border-p-line" : undefined}>
            {entries.map((post) => (
              <article key={post.slug} className="border-b border-p-line py-8">
                {/* Titles and summaries are English in every locale, so
                    they keep English direction on an Arabic page. */}
                <div dir="ltr" lang="en">
                  {/* The link spans both halves of the headline, so the whole
                      title is one hit target. Blog posts have no subtitle. */}
                  <h2 className="text-feature leading-[1.2] tracking-[-0.02em] text-pretty">
                    <Link
                      href={`/${section}/${post.slug}`}
                      className="text-p-ink transition-colors hover:text-p-primary"
                    >
                      <span className="block font-bold">{post.title}</span>
                      {post.subtitle && (
                        <span className="mt-1 block font-normal text-p-ink-2">
                          {post.subtitle}
                        </span>
                      )}
                    </Link>
                  </h2>

                  <p className="mt-3 text-body leading-[1.7] text-p-ink-2 text-pretty">
                    {post.summary}
                  </p>
                </div>

                {/* Under the summary, one line with the date, the byline, and
                    the reading time. The byline carries no link here, because
                    the only link in a row is the title. */}
                <p className="mt-4 text-small text-p-ink-3">
                  <time dateTime={post.date}>
                    {format.dateTime(new Date(post.date), "postDate")}
                  </time>
                  {post.author ? (
                    <>
                      {" · "}
                      {tBlog("by")} <Ltr>{post.author}</Ltr>
                    </>
                  ) : (
                    section === "blog" && (
                      <>
                        {" · "}
                        {tBlog("team")}
                      </>
                    )
                  )}
                  {readingMinutes[post.slug] !== undefined && (
                    <>
                      {" · "}
                      {tBlog("readingTime", { minutes: readingMinutes[post.slug] })}
                    </>
                  )}
                </p>

                {/* A second line with the tags. A tag is a square label with
                    a rule around it, so it reads as a tag and not as a link.
                    Pressing one filters the list to its type. */}
                {"tags" in post && (
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-small">
                    <span className="text-p-ink-3">{tBlog("tagsLabel")}</span>
                    {post.tags.map((name) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => setFilter("tag", name)}
                        aria-pressed={tag === name}
                        className={`cursor-pointer border px-2 py-0.5 transition-colors hover:border-p-primary hover:text-p-primary ${
                          tag === name
                            ? "border-p-primary text-p-primary"
                            : "border-p-line text-p-ink-2"
                        }`}
                      >
                        {tBlog(`tags.${name}`)}
                      </button>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
