import { routing } from "@/i18n/routing";
import { OG_CONTENT_TYPE, OG_SIZE, sectionCard } from "@/lib/og-card";

// Next reads `alt` as a static export, so it cannot follow the locale.
// It is the English section title, from `faq.meta.title` in messages/en.json.
export const alt = "Frequently asked questions";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return sectionCard(params, "faq.meta", "/faq");
}
