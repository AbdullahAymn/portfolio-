"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface ScreenshotGalleryProps {
  title: string;
  screenshots: string[];
}

export function ScreenshotGallery({
  title,
  screenshots,
}: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % screenshots.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + screenshots.length) % screenshots.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, screenshots.length]);

  if (screenshots.length === 0) return null;

  return (
    <section className="space-y-2.5">
      <h2 className="font-pixel text-xs text-[var(--os-amber)]">
        ▤ SCREENSHOTS [{screenshots.length}]
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {screenshots.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="bevel-in group relative aspect-[16/10] w-full overflow-hidden bg-[#070b0f] text-left focus:outline-2 focus:outline-dotted focus:outline-[var(--os-amber)]"
          >
            <Image
              src={src}
              alt={`${title} screenshot ${index + 1}`}
              fill
              sizes="(max-width: 640px) 100vw, 480px"
              className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
            />
            <span className="absolute right-1.5 bottom-1.5 border border-[var(--os-accent)] bg-[#070b0f]/85 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#26d98c]">
              VIEW [{index + 1}]
            </span>
          </button>
        ))}
      </div>

      {/* Accessible Retro Lightbox */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshot viewer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="bevel-out flex w-full max-w-4xl flex-col bg-[var(--os-win-bg)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between gap-2 px-3 py-1.5 text-white"
              style={{
                background:
                  "linear-gradient(90deg, var(--os-title-a), var(--os-title-b))",
              }}
            >
              <span className="truncate font-pixel text-[11px]">
                IMAGE_VIEWER.EXE — {activeIndex + 1}/{screenshots.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close screenshot viewer"
                className="bevel-out bg-[var(--os-btn-bg)] px-2 py-0.5 font-mono text-xs font-bold text-[var(--os-btn-fg)] hover:bg-[var(--os-danger)] hover:text-white"
              >
                ×
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#070b0f]">
              <Image
                src={screenshots[activeIndex]}
                alt={`${title} screenshot ${activeIndex + 1}`}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>

            {screenshots.length > 1 && (
              <div className="flex items-center justify-between border-t border-[var(--os-bevel-mid)] bg-[var(--os-panel)] px-3 py-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + screenshots.length) %
                        screenshots.length
                    )
                  }
                  className="os-btn"
                >
                  ◄ PREV
                </button>
                <span className="font-mono text-[11px] text-[var(--os-muted)]">
                  ESC TO CLOSE
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % screenshots.length)
                  }
                  className="os-btn os-btn-amber"
                >
                  NEXT ►
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
