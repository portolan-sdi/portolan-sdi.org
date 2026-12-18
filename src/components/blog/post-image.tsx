"use client";

import { useRef, type ReactNode } from "react";
import { useTranslations } from "next-intl";

// A picture in a blog post, set as a centered inset with a rule around it.
// The inset is at most 28rem wide, so a screenshot or a chart does not take
// the whole text column. A click on the picture opens it at full size in a
// modal dialog. Escape, the close button, or a click anywhere in the dialog
// closes it again. The page under the dialog does not scroll while it is open.
// The dialog itself covers the window and carries the dark field, because
// ::backdrop does not read the color tokens in every browser.
//
// The children are the caption. A picture that carries its own text, such as
// a meme, takes no caption.

interface PostImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  children?: ReactNode;
}

export function PostImage({ src, alt, width, height, children }: PostImageProps) {
  const t = useTranslations("blog.image");
  const dialog = useRef<HTMLDialogElement>(null);

  function open() {
    document.documentElement.style.overflow = "hidden";
    dialog.current?.showModal();
  }

  function close() {
    dialog.current?.close();
  }

  return (
    <figure className="mt-10 mb-10">
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="mx-auto block w-full max-w-[28rem] cursor-zoom-in border border-p-line transition-colors hover:border-p-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-p-primary"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static post media, like every other post picture */}
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className="block h-auto w-full"
        />
        <span className="sr-only">{t("expand")}</span>
      </button>
      {children && (
        <figcaption className="mx-auto mt-2 max-w-[28rem] text-center text-small text-p-ink-3">
          {children}
        </figcaption>
      )}

      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => {
          document.documentElement.style.overflow = "";
        }}
        onClick={close}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none cursor-zoom-out items-center justify-center bg-p-ink/90 p-4 backdrop:bg-transparent open:flex"
      >
        <div className="flex flex-col items-end gap-2">
          <button
            type="button"
            onClick={close}
            className="cursor-pointer border border-p-on-primary px-3 py-1 text-small text-p-on-primary transition-colors hover:bg-p-on-primary hover:text-p-ink"
          >
            {t("close")}
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element -- the same file as the inset, at full size */}
          <img
            src={src}
            alt=""
            width={width}
            height={height}
            className="block h-auto max-h-[calc(100dvh-6rem)] w-auto max-w-[calc(100vw-2rem)] bg-p-paper"
          />
        </div>
      </dialog>
    </figure>
  );
}
