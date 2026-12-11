import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getDirection } from "@/i18n/direction";

// The link preview card for the homepage and for each section page. It is
// the PageHero band at 1200 by 630: the Buenos Aires night photograph in
// grayscale under a `--p-primary` multiply, with white text.
//
// Satori, which backs `next/og`, has no blend modes, so `assets/og/band.jpg`
// holds the photograph with the multiply already applied. Regenerate it from
// `public/img/home/buenos-aires-night.webp` if the band changes:
//
//   ffmpeg -i public/img/home/buenos-aires-night.webp \
//     -vf "scale=-2:630,crop=1200:630,format=gray,format=rgb24,\
//     colorchannelmixer=rr=0.2549:rg=0:rb=0:gr=0:gg=0.3882:gb=0:br=0:bg=0:bb=0.8" \
//     -q:v 3 assets/og/band.jpg
//
// The channel factors are `--p-primary` (#4163cc) divided by 255.
//
// Satori does not implement the Unicode bidi algorithm, so it sets Arabic
// word runs in reverse. An RTL card shows the wordmark and the domain only.
// Blog posts set their own picture and do not use this card.

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const ON_PRIMARY = "#ffffff";

const asset = (file: string) => readFile(join(process.cwd(), "assets", file));

interface BandCardProps {
  locale: string;
  /** The headline. Not shown on an RTL card. */
  title: string;
  /** The path after the domain, such as "/quickstart". Omit for the homepage. */
  route?: string;
}

export async function bandCard({ locale, title, route = "" }: BandCardProps) {
  const rtl = getDirection(locale) === "rtl";
  const [band, hanken, mono] = await Promise.all([
    asset("og/band.jpg"),
    asset("fonts/hanken-800.ttf"),
    asset("fonts/jetbrains-400.ttf"),
  ]);
  const bandSrc = `data:image/jpeg;base64,${band.toString("base64")}`;
  // The homepage headline is a sentence. A section title is a few words, so
  // it sets larger.
  const short = title.length <= 28;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#16170f",
          color: ON_PRIMARY,
          fontFamily: "Hanken",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bandSrc}
          width={OG_SIZE.width}
          height={OG_SIZE.height}
          alt=""
          style={{ position: "absolute", top: 0, left: 0 }}
        />
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 72px",
            position: "relative",
          }}
        >
          {/* The two-pennant mark in white on the band, never mirrored. */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="52" height="52" viewBox="0 0 32 32">
              <g fill={ON_PRIMARY}>
                <path d="M2.83 18.247l26.34-9.124L2.83 0z" />
                <path d="M29.17 32V13.753L2.83 22.877z" />
              </g>
            </svg>
            {!rtl && (
              <div style={{ fontSize: 44, letterSpacing: "-0.015em" }}>
                Portolan
              </div>
            )}
          </div>

          <div
            style={{
              display: "flex",
              maxWidth: 1000,
              fontSize: rtl ? 132 : short ? 104 : 72,
              lineHeight: short || rtl ? 1.02 : 1.06,
              letterSpacing: "-0.035em",
            }}
          >
            {rtl ? "Portolan" : title}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              direction: "ltr",
            }}
          >
            <div style={{ width: 56, height: 3, background: ON_PRIMARY }} />
            <div
              style={{
                fontFamily: "JetBrains",
                fontSize: 25,
                letterSpacing: "0.02em",
              }}
            >
              {`portolan-sdi.org${route}`}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Hanken", data: hanken, style: "normal", weight: 800 },
        { name: "JetBrains", data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}

/** Reads one string from a locale's messages, by dotted path. */
export async function ogMessage(locale: string, key: string): Promise<string> {
  const messages = (await import(`../../messages/${locale}.json`)).default;
  return key
    .split(".")
    .reduce<unknown>((node, part) => (node as Record<string, unknown>)[part], messages) as string;
}

/** The band card for a section page, titled from its `<namespace>.meta.title`. */
export async function sectionCard(
  params: Promise<{ locale: string }>,
  namespace: string,
  route: string,
) {
  const { locale } = await params;
  const title = await ogMessage(locale, `${namespace}.title`);
  return bandCard({ locale, title, route });
}
