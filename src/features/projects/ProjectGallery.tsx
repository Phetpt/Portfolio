import { Modal } from "@/components/common/Modal";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import type { Project } from "@/types/portfolio";

const control =
  "inline-flex size-10 items-center justify-center rounded-full border border-line text-ink-2 hover:text-cream hover:border-cream cursor-pointer";

export function ProjectGallery({
  images,
}: {
  images: NonNullable<Project["screenshots"]>;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const count = images.length;
  if (!count) return null;
  return (
    <section aria-label="Application screenshots">
      <div
        className={`flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 sm:grid ${count === 1 ? "sm:grid-cols-1" : count === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}
      >
        {images.slice(0, 3).map((image, i) => (
          <button
            type="button"
            key={image.src}
            onClick={() => setIndex(i)}
            aria-haspopup="dialog"
            aria-label={`Enlarge ${image.caption}`}
            className="group relative shrink-0 w-full snap-center cursor-zoom-in rounded-xl border border-line hover:border-cream focus-visible:outline-offset-[-4px]"
          >
            <img
              src={import.meta.env.BASE_URL + image.src}
              alt={image.alt}
              width={1360}
              height={850}
              loading="lazy"
              className="rounded-xl w-full"
            />
            <span className="absolute bottom-2 right-2 rounded-lg bg-surface p-2 text-ink shadow-sm group-hover:text-cream">
              <Expand size={16} aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
      {count > 1 && (
        <button
          type="button"
          className={`text-cream text-sm py-2 cursor-pointer hover:underline ${count <= 3 ? "sm:hidden" : ""}`}
          onClick={() => setIndex(0)}
        >
          View all {count} photos →
        </button>
      )}
      {index !== null && (
        <Modal
          title="Application screenshots"
          showTitle={false}
          onClose={() => setIndex(null)}
          onKeyDown={(event) => {
            if (
              count < 2 ||
              event.altKey ||
              event.ctrlKey ||
              event.metaKey ||
              event.shiftKey
            )
              return;
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              setIndex(
                (index + count + (event.key === "ArrowLeft" ? -1 : 1)) % count,
              );
            }
          }}
          maxWidth="4xl"
          className="p-3 sm:p-5 pt-16 sm:pt-16"
        >
          <Lightbox images={images} index={index} onChange={setIndex} />
        </Modal>
      )}
    </section>
  );
}

function Lightbox({
  images,
  index,
  onChange,
}: {
  images: NonNullable<Project["screenshots"]>;
  index: number;
  onChange: (index: number) => void;
}) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const count = images.length;
  const image = images[index];

  function move(offset: number) {
    onChange((index + offset + count) % count);
  }

  return (
    <div>
      <div
        className="touch-pan-y touch-pinch-zoom"
        onTouchStart={(event) => {
          const touch = event.touches[0];
          start.current =
            event.touches.length === 1
              ? { x: touch.clientX, y: touch.clientY }
              : null;
        }}
        onTouchCancel={() => {
          start.current = null;
        }}
        onTouchEnd={(event) => {
          const origin = start.current;
          start.current = null;
          if (!origin || count < 2) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - origin.x;
          if (
            Math.abs(dx) > 48 &&
            Math.abs(dx) > Math.abs(touch.clientY - origin.y)
          )
            move(dx < 0 ? 1 : -1);
        }}
      >
        <img
          key={image.src}
          src={import.meta.env.BASE_URL + image.src}
          alt={image.alt}
          width={1360}
          height={850}
          className="w-full max-h-[60dvh] object-contain rounded-xl"
        />
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <p aria-live="polite" aria-atomic="true" className="text-sm">
          {count > 1 && (
            <span className="mr-3 inline-block font-mono text-xs text-cream">
              {index + 1} / {count}
            </span>
          )}
          {image.caption}
        </p>
        {count > 1 && (
          <div className="flex gap-2">
            <button
              type="button"
              className={control}
              aria-label="Previous screenshot"
              onClick={() => move(-1)}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={control}
              aria-label="Next screenshot"
              onClick={() => move(1)}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
