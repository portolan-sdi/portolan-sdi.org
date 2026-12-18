"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

// A figure inside a blog post: a screenshot, a recording, or an embed, with a
// numbered caption row.
//
// Two rules come from PipelineFigure (src/components/pipeline-figure.tsx). The
// figure carries dir="ltr" so it never mirrors in Arabic, and the caption is
// mono at the eyebrow step. Corners stay square and the frame is a rule, not a
// shadow.
//
// Omit `src` while an asset is still missing. The figure then draws its frame
// at the declared ratio and names what belongs there, so an unfinished post is
// obvious in review.

interface PostFigureProps {
  /** Figure number, written by the post author. */
  n: number;
  children?: ReactNode;
  wide?: boolean;
  caption: string;
  /** Asset path under /public. Omit while the asset is pending. */
  src?: string;
  /** Required whenever `src` is set. */
  alt?: string;
  /** CSS aspect-ratio for the frame. */
  ratio?: string;
  /** Optional destination for a linked figure. */
  href?: string;
  /** What belongs here. Shown in the placeholder only. */
  pending?: string;
  /**
   * Show the picture with no frame: no rule, no fill, and no offset block.
   * Use it for a screenshot that has its own shape, such as a window with
   * rounded corners on a transparent ground.
   */
  bare?: boolean;
  /**
   * Set the picture at the width of the text with no frame, no offset
   * block, and a plain caption under it, as `plain` does for PostLoopFigure
   * and PostEmbed. The figure ignores `wide`.
   */
  plain?: boolean;
}

export function PostFigure({
  n,
  children,
  wide = false,
  caption,
  src,
  alt,
  ratio = "16 / 9",
  href,
  pending,
  bare = false,
  plain = false,
}: PostFigureProps) {
  const t = useTranslations("blog");

  return (
    <figure
      dir="ltr"
      className={plain ? "mt-8 mb-8" : `post-figure my-10${wide ? " post-figure-wide" : ""}`}
    >
      <div
        className={
          bare || plain
            ? "relative min-w-0 overflow-hidden"
            : "post-media-frame relative overflow-hidden border border-p-line bg-p-paper"
        }
      >
        {href && (
          <a
            href={href}
            className="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-p-primary"
          >
            <span className="sr-only">{caption}</span>
          </a>
        )}
        {children ?? (src ? (
          // The site does not use next/image anywhere. Remote and local assets
          // both render as a plain img, as in Shot (talks-page.tsx).
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt ?? caption}
            loading="lazy"
            decoding="async"
            className="block w-full"
            style={{ aspectRatio: ratio, objectFit: "cover" }}
          />
        ) : (
          <div
            className="flex flex-col items-center justify-center gap-2 bg-p-bg-soft p-6 text-center"
            style={{ aspectRatio: ratio }}
          >
            <span className="text-small text-p-primary">
              {t("figurePending")}
            </span>
            {pending && (
              <span className="text-small text-p-ink-3">
                {pending}
              </span>
            )}
          </div>
        ))}
      </div>

      {plain ? (
        <figcaption className="mt-2 text-center text-small text-p-ink-3">{caption}</figcaption>
      ) : (
        <figcaption className="flex items-baseline gap-3 border border-p-line px-4 py-3">
          <span className="shrink-0 text-small text-p-ink-3">
            {t("figureLabel", { n })}
          </span>
          <span className="text-small leading-[1.55] text-p-ink-2 text-pretty">
            {caption}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
