import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CaseStudiesIndexPage } from "@/components/case-studies-index-page";
import { alternateLanguages, localeUrl } from "@/lib/site";
import { cardImages } from "@/lib/og-meta";

const ROUTE = "/case-studies";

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
  const t = await getTranslations({ locale, namespace: "case-studies.meta" });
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

export default async function CaseStudies({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <CaseStudiesIndexPage />;
}
