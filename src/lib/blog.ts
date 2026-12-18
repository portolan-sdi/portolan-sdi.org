/**
 * The blog post registry.
 *
 * Post bodies are MDX in `src/content/blog/`. This file holds the metadata the
 * index, the sitemap, and `generateMetadata` need, so none of them has to
 * compile a post body to read its title.
 *
 * Post titles and summaries are English only, which is why they live here and
 * not in `messages/`. Every other user-facing string on the site is translated
 * and belongs in `messages/`. A post is served in English under `/es/` and
 * `/ar/` with a translated notice above the body.
 *
 * A new post needs an entry here and a file at
 * `src/content/blog/<slug>.mdx`. The route prerenders from this list and
 * returns 404 for any slug that is not in it.
 */

/**
 * The fields that blog posts, tutorials, and case studies share. Tutorials
 * and case studies can carry a subtitle. Blog posts cannot.
 */
export interface Article {
  /** URL segment, and the MDX file name without its extension. */
  slug: string;
  title: string;
  /**
   * The half of the headline that follows the colon. It sets on its own line
   * under the title, so a two-part headline never wraps as one long string.
   */
  subtitle?: string;
  /** ISO calendar date, such as "2026-08-26". */
  date: string;
  /**
   * Byline, for a piece written by one person. A piece by the project as a
   * whole sets no author.
   *
   * The name is English only, for the same reason the title is: it is content,
   * not chrome. The word in front of it comes from `messages/`.
   */
  author?: string;
  /** Where the byline links. Requires `author`. */
  authorUrl?: string;
  /** One or two sentences. Feeds the index, the meta description, and the feed. */
  summary: string;
}

/**
 * What a post does. The blog index filters by these. Each label lives in
 * `messages/` under `blog.tags`, because the filter is page chrome.
 */
export const POST_TAGS = ["release", "explainer", "case-study", "round-up", "why-portolan"] as const;
export type PostTag = (typeof POST_TAGS)[number];

/** A blog post has one title line. Put the whole headline in `title`. */
export type BlogPost = Omit<Article, "subtitle"> & {
  subtitle?: never;
  /** One or more of POST_TAGS. */
  tags: PostTag[];
  /**
   * The picture that link previews show, as a path under `public/`. It sets
   * `og:image` and the Twitter card image. Use a picture from the post, or a
   * variant of one. The blog index shows no pictures.
   */
  image: string;
};

/** Newest first. The index renders this order as written. */
export const POSTS: BlogPost[] = [
  {
    slug: "simulating-the-nepal-floods",
    title: "Simulating the Nepal Floods with an Agent",
    date: "2026-12-18",
    tags: ["explainer"],
    author: "Nissim Lebovits",
    authorUrl: "https://nlebovits.github.io/",
    image: "/video/syabrubesi-flood.webp",
    summary:
      "From one prompt and two hours of light follow-ups, an agent pulled Nepal flood data from the Portolan registry and built a 3D flood simulation of Syabrubesi. It mapped affected roads and buildings, wrote and compared several flood models, and checked them against the UNOSAT flood extent.",
  },
  {
    slug: "why-portolan-easy-to-publish",
    title: "Why Portolan: Easy to Publish",
    date: "2026-12-16",
    author: "Chris Holmes",
    tags: ["why-portolan"],
    authorUrl: "https://9eo.org/",
    image: "/video/geoparquet-browser.webp",
    summary:
      "Part 2 of the Why Portolan series is about publishing. A Portolan catalog is plain files online, and an agent with the Portolan skills can research, convert, document, style, and publish one from one prompt.",
  },
  {
    slug: "a-better-spatial-data-infrastructure",
    title: "A Better Spatial Data Infrastructure",
    date: "2026-12-11",
    author: "Chris Holmes",
    tags: ["why-portolan"],
    authorUrl: "https://9eo.org/",
    image: "/img/blog/better-sdi-crop-chart.webp",
    summary:
      "Spatial data infrastructure got the policy right and the technology wrong. This post sets out what better SDI technology needs, and how AI agents could change how people use it.",
  },
  {
    slug: "sdis-for-the-agent-era",
    title: "SDIs for the Agent Era",
    date: "2026-12-09",
    tags: ["explainer"],
    author: "Nissim Lebovits",
    authorUrl: "https://nlebovits.github.io/",
    image: "/img/blog/zenodo-requests.webp",
    summary:
      "Legacy SDIs throttle, truncate, and slow down the agents that could get the most value from their data, while agent traffic overloads their servers. This first post in a series explains why Portolan is built around the cloud-native access patterns that agents work best with.",
  },
  {
    slug: "portolan-and-the-great-retooling",
    title: "Portolan and the Great Retooling",
    date: "2026-12-03",
    tags: ["explainer"],
    author: "Nissim Lebovits",
    authorUrl: "https://nlebovits.github.io/",
    image: "/img/blog/retooling-adoption-curve-portolan.webp",
    summary:
      "At the CNG Forum in Utah, Ian Schuler described a \"Great Retooling\" toward cloud-native geospatial. Portolan makes it easy for geospatial professionals to take advantage of that shift without becoming experts in every cloud-native format.",
  },
  {
    slug: "ecosystem-round-up-november-2026",
    title: "Portolan Ecosystem Round-Up: November 2026",
    date: "2026-12-01",
    tags: ["round-up"],
    author: "Chris Holmes",
    authorUrl: "https://9eo.org/",
    image: "/video/roundup-pergamino.webp",
    summary:
      "In the three months since launch, the Portolan registry grew from 18 catalogs to 104, many from contributors outside the core team. Highlights include 36 million field boundaries from WRI and a QGIS plugin that searches the whole registry.",
  },
  {
    slug: "portolan-v0-3",
    title: "Portolan v0.3",
    date: "2026-11-18",
    tags: ["release"],
    author: "Cayetano Benavent",
    image: "/img/blog/spec-v0-3-release.webp",
    summary:
      "Portolan v0.3 accepts Parquet with native geometry types and lets assets link to data where it already sits, with s3:// URLs. It also opens incubating drafts for a STAC-GeoParquet catalog index, Zarr, and Apache Iceberg.",
  },
  {
    slug: "building-portolan-firms",
    title: "Building Portolan: FIRMS Mirror",
    date: "2026-10-13",
    tags: ["case-study"],
    author: "Chris Holmes",
    authorUrl: "https://9eo.org/",
    image: "/video/firms-explorer.webp",
    summary:
      "This mirror publishes 25 years of NASA FIRMS fire detections as year-partitioned GeoParquet, which a GitHub Action updates several times a day. Most of the post covers the browser explorer, which reads yearly PMTiles with a column for each day.",
  },
  {
    slug: "building-portolan-trimet",
    title: "Building Portolan: TriMet Mirror",
    date: "2026-09-16",
    tags: ["case-study"],
    author: "Chris Holmes",
    authorUrl: "https://9eo.org/",
    image: "/img/blog/trimet-developer-page.webp",
    summary:
      "On a flight to Oregon, Chris Holmes had an agent mirror the open data of TriMet, Portland's transit agency, into a git-backed Portolan catalog. The catalog and a browser themed in TriMet's colors took under three hours of work.",
  },
  {
    slug: "introducing-portolan",
    title: "Introducing Portolan",
    date: "2026-09-02",
    tags: ["release"],
    image: "/video/portolan-demo-one.jpg",
    summary:
      "Portolan is an open-source specification and toolkit for publishing geospatial data as cloud-native files with STAC metadata in object storage, with no servers or databases to run. The launch post walks through the specification and the first catalogs built with it.",
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((post) => post.slug === slug);
}

/**
 * The headline as one string, for a document title, an OG title, or anywhere
 * else that cannot set two lines.
 *
 * A colon joins the two halves, except when the title carries one already. A
 * series title such as "Building Portolan: TriMet Mirror" would otherwise read
 * with two colons, and the second one would look like a typo.
 */
export function fullTitle(post: Article | BlogPost): string {
  if (!post.subtitle) return post.title;
  const join = post.title.includes(":") ? " — " : ": ";
  return `${post.title}${join}${post.subtitle}`;
}
