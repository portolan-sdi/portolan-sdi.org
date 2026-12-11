import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono, Cairo } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { routing } from "@/i18n/routing";
import { getDirection } from "@/i18n/direction";
import { SITE_ORIGIN, alternateLanguages, localeUrl } from "@/lib/site";
import { siteJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/json-ld";
import { LinkTracker } from "@/components/link-tracker";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t("title");
  const description = t("description");

  return {
    metadataBase: new URL(SITE_ORIGIN),
    // Child routes set a bare page title, such as "Registry". The template
    // appends the brand so a result for any page names the project.
    title: { default: title, template: "%s · Portolan" },
    description,
    icons: { icon: "/logo-mark.svg" },
    alternates: {
      canonical: localeUrl(locale),
      languages: alternateLanguages(),
    },
    openGraph: {
      type: "website",
      siteName: "Portolan",
      title,
      description,
      url: localeUrl(locale),
      locale,
      // og:image comes from the opengraph-image route in this segment. The
      // homepage card is the only one whose alt does not change with the
      // locale, so the file carries it and no page overrides it here. A
      // section page sets its own `images` and its own translated alt, which
      // outranks the file.
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const dir = getDirection(locale);
  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "meta" });
  const description = t("description");

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${hanken.variable} ${jetbrainsMono.variable} ${cairo.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <JsonLd data={siteJsonLd({ locale, description })} />
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
        <Analytics />
        <LinkTracker />
        <SpeedInsights />
      </body>
    </html>
  );
}
