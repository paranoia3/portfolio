"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Content, Shot } from "@/content/types";

type Props = { shots: Shot[]; title: string; ui: Content["ui"] };

export function Gallery({ shots, title, ui }: Props) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const shot = shots[index];
  const go = (step: number) => setIndex(i => (i + step + shots.length) % shots.length);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (!el.open) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl border border-line bg-surface"
        aria-label={`${ui.openFull}: ${shot.caption}`}
      >
        <Image
          src={shot.src}
          alt={`${title}: ${shot.caption}`}
          fill
          sizes="(min-width: 1024px) 960px, 100vw"
          className="object-contain"
          priority={index === 0}
        />
      </button>
      <p className="mt-3 text-sm text-muted">
        <span className="font-mono text-[13px] text-faint tabular-nums">
          {index + 1}/{shots.length}
        </span>{" "}
        {shot.caption}
      </p>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-2" role="list" aria-label={ui.gallery}>
        {shots.map((s, i) => (
          <button
            key={s.src}
            type="button"
            role="listitem"
            onClick={() => setIndex(i)}
            aria-label={s.caption}
            aria-current={i === index}
            className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md border bg-surface transition-opacity duration-150 ease-out ${
              i === index ? "border-ink" : "border-line opacity-60 hover:opacity-100"
            }`}
          >
            <Image src={s.src} alt="" fill sizes="96px" className="object-cover object-top" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        onClick={e => e.target === dialog.current && dialog.current.close()}
        className="m-auto max-h-[94vh] max-w-[96vw] bg-transparent p-0 backdrop:bg-black/80"
      >
        <div className="relative">
          <Image
            src={shot.src}
            alt={`${title}: ${shot.caption}`}
            width={shot.width}
            height={shot.height}
            className="max-h-[86vh] w-auto rounded-lg object-contain"
          />
          <div className="mt-3 flex items-center justify-between gap-4 text-sm text-white">
            <span>{shot.caption}</span>
            <span className="flex shrink-0 gap-2">
              <button type="button" onClick={() => go(-1)} className="rounded-md bg-white/15 px-3 py-1 hover:bg-white/25" aria-label={ui.prev}>
                ←
              </button>
              <button type="button" onClick={() => go(1)} className="rounded-md bg-white/15 px-3 py-1 hover:bg-white/25" aria-label={ui.next}>
                →
              </button>
              <button type="button" onClick={() => dialog.current?.close()} className="rounded-md bg-white/15 px-3 py-1 hover:bg-white/25" aria-label={ui.close}>
                ✕
              </button>
            </span>
          </div>
        </div>
      </dialog>
    </div>
  );
}
