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
export interface BlogPost {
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
   * Byline, for a post written by one person. A post by the project as a
   * whole sets no author and renders no byline.
   *
   * The name is English only, for the same reason the title is: it is content,
   * not chrome. The word in front of it comes from `messages/`.
   */
  author?: string;
  /** Where the byline links. Requires `author`. */
  authorUrl?: string;
  /** One or two sentences. Feeds the meta description and the feed. */
  summary: string;
  /**
   * A picture from the post body, as a path under `public/`. The blog index
   * shows it on the card of the post. Choose one that the post itself shows.
   */
  image?: string;
  /** CSS object-position for the index card crop. Defaults to top, centered. */
  imagePosition?: string;
}

/** Newest first. The index renders this order as written. */
export const POSTS: BlogPost[] = [
  {
    slug: "what-agents-want-from-an-sdi",
    title: "What Agents Want from an SDI",
    date: "2026-12-09",
    author: "Nissim Lebovits",
    authorUrl: "https://nlebovits.github.io/",
    image: "/img/blog/zenodo-requests.webp",
    imagePosition: "center",
    summary:
      "Legacy SDIs throttle, truncate, and slow down the agents that could get the most value from their data, while agent traffic overloads their servers. This first post in a series argues that agents work best with cloud-native files in object storage.",
  },
  {
    slug: "portolan-and-the-great-retooling",
    title: "Portolan and the Great Retooling",
    date: "2026-12-03",
    author: "Nissim Lebovits",
    authorUrl: "https://nlebovits.github.io/",
    image: "/img/blog/retooling-adoption-curve-portolan.webp",
    imagePosition: "center",
    summary:
      "Cloud-native geospatial is becoming the way to publish and use geospatial data, but its tools are hard to approach. Portolan turns them into clear norms that most geospatial professionals can follow on their own.",
  },
  {
    slug: "ecosystem-round-up-november-2026",
    title: "Portolan Ecosystem Round-Up",
    subtitle: "November 2026",
    date: "2026-12-01",
    author: "Chris Holmes",
    authorUrl: "https://9eo.org/",
    image: "/video/roundup-pergamino.webp",
    imagePosition: "left top",
    summary:
      "Three months after launch, the Portolan registry holds 104 catalogs and 7,100 collections. A round-up of the new data, software, writing, and talks across the ecosystem.",
  },
  {
    slug: "portolan-v0-3",
    title: "Portolan v0.3",
    subtitle: "Meeting geospatial data where it already lives",
    date: "2026-11-18",
    author: "Cayetano Benavent",
    image: "/img/blog/spec-v0-3-release.webp",
    imagePosition: "left top",
    summary:
      "Portolan v0.3 accepts native geospatial Parquet, makes rasters easier to display and understand, and starts incubating a GeoParquet catalog index, a Zarr profile, and an Iceberg convention.",
  },
  {
    slug: "building-portolan-firms",
    title: "Building Portolan: FIRMS Mirror",
    subtitle: "More than 600 million fire detections on one timeline",
    date: "2026-10-13",
    author: "Chris Holmes",
    authorUrl: "https://9eo.org/",
    image: "/video/firms-explorer.webp",
    summary:
      "NASA FIRMS publishes 25 years of active fire detections and updates them several times a day. The mirror carries the whole archive as year-partitioned GeoParquet and PMTiles, which an explorer reads to draw every detection since 2000.",
  },
  {
    slug: "building-portolan-trimet",
    title: "Building Portolan: TriMet Mirror",
    subtitle: "Three hours from shapefiles to a live catalog",
    date: "2026-09-16",
    author: "Chris Holmes",
    authorUrl: "https://9eo.org/",
    image: "/img/blog/trimet-developer-page.webp",
    summary:
      "TriMet publishes eight geospatial datasets as plain files. Mirroring them into a Portolan catalog, with a custom-themed browser, took about three hours of work on a plane.",
  },
  {
    slug: "introducing-portolan",
    title: "Introducing Portolan",
    subtitle: "A serverless spatial data infrastructure",
    date: "2026-09-02",
    image: "/video/portolan-demo-one.jpg",
    summary:
      "Cloud-optimized formats and STAC metadata make it possible to run a spatial data infrastructure as files in a bucket. Portolan is an open-source spec and toolkit for building one.",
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
export function fullTitle(post: BlogPost): string {
  if (!post.subtitle) return post.title;
  const join = post.title.includes(":") ? " — " : ": ";
  return `${post.title}${join}${post.subtitle}`;
}
