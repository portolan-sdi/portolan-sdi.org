import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { RegistryPage } from "@/components";
import { getCatalogs } from "@/lib/catalogs";
import { parseExplorerParams } from "@/lib/explorer-url";
import { alternateLanguages, localeUrl } from "@/lib/site";
import { cardImages } from "@/lib/og-meta";

const ROUTE = "/registry";

interface PageProps {
  params: Promise<{ locale: string }>;
  // The explorer keeps its extent, query, and page in the URL. Reading them
  // here renders a shared link's results on the first paint, which also makes
  // this route render per request.
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

// The locale layout sets a canonical of the home page for the whole segment,
// so a route that does not override it declares itself a duplicate of `/`.
// Title and description come from this page's own namespace for the same
// reason.
export async function generateMetadata({
  params,
}: Pick<PageProps, "params">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "registry.meta" });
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

export default async function Registry({ params, searchParams }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const initial = parseExplorerParams(await searchParams);

  let catalogs: Awaited<ReturnType<typeof getCatalogs>>["catalogs"] = [];
  try {
    const data = await getCatalogs();
    catalogs = data.catalogs;
  } catch (err) {
    console.error("Failed to fetch catalogs:", err);
  }

  return <RegistryPage catalogs={catalogs} initial={initial} />;
}
