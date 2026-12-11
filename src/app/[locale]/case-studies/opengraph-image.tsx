import { routing } from "@/i18n/routing";
import { sectionCard } from "@/lib/og-card";
import { OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-meta";

// The alt text is not here. Next reads an `alt` export one time for the whole
// segment, so it cannot follow the locale. The page sets the translated alt
// through `cardImages` in `src/lib/og-meta.ts`, which outranks this file.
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
  return sectionCard(params, "case-studies.meta", "/case-studies");
}
