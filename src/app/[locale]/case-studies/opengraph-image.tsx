import { routing } from "@/i18n/routing";
import { OG_CONTENT_TYPE, OG_SIZE, sectionCard } from "@/lib/og-card";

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
