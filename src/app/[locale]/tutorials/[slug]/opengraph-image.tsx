import { OG_CONTENT_TYPE, OG_SIZE, sectionCard } from "@/lib/og-card";

// A tutorial has no picture of its own, so it takes the tutorials band card.
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return sectionCard(params, "tutorials.meta", "/tutorials");
}
