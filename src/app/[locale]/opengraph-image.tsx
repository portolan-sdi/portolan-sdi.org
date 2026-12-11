import { routing } from "@/i18n/routing";
import { OG_CONTENT_TYPE, OG_SIZE, bandCard, ogMessage } from "@/lib/og-card";

export const alt = "Portolan";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return bandCard({ locale, title: await ogMessage(locale, "meta.title") });
}
