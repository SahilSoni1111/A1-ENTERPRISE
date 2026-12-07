import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const INTERVAL = 5000; // ms between slides

/**
 * Photo slideshow for a product page.
 * - Moves to the next photo every 5 seconds.
 * - Arrows, thumbnails, and the ← → keys let people pick a photo; picking one restarts the timer.
 * - Pauses while the pointer is over the photo, and has a pause / play button.
 * images: [{ src, alt }]
 */
export default function ProductGallery({ images = [] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
  const [hovered, setHovered] = useState(false);
  const thumbsRef = useRef(null);
  const total = images.length;
  const running = playing && !hovered && total > 1;

  const go = useCallback((i) => setActive(((i % total) + total) % total), [total]);

  // Advance after INTERVAL. Depends on `active`, so a manual pick restarts the countdown.
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => go(active + 1), INTERVAL);
    return () => clearTimeout(id);
  }, [active, running, go]);

  // Keep the active thumbnail in view when the strip scrolls (small screens).
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[active];
    if (!thumb) return;
    strip.scrollTo({ left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  if (!total) return null;

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") go(active - 1);
    if (e.key === "ArrowRight") go(active + 1);
  };

  const arrow =
    "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-[3px] bg-white/90 text-ink transition-colors hover:bg-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow";

  return (
    <div>
      <figure
        role="region"
        aria-roledescription="carousel"
        aria-label="Product photos"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-ink">
          {images.map((img, i) => (
            <div
              key={img.src}
              aria-hidden={i !== active}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* Blurred copy fills the empty side bars, so odd-sized photos don't sit in black boxes. */}
              <img src={img.src} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl" />
              <img src={img.src} alt={img.alt} className="relative h-full w-full object-contain" />
            </div>
          ))}

          {total > 1 && (
            <>
              <button type="button" onClick={() => go(active - 1)} aria-label="Previous photo" className={`${arrow} left-3`}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => go(active + 1)} aria-label="Next photo" className={`${arrow} right-3`}>
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Time until the next photo */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
                <div
                  key={`${active}-${running}`}
                  className="h-full origin-left bg-red"
                  style={{
                    animation: running ? `gallery-progress ${INTERVAL}ms linear forwards` : "none",
                    transform: running ? undefined : "scaleX(0)",
                  }}
                />
              </div>
            </>
          )}
        </div>

        <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-muted">
          <span aria-live={running ? "off" : "polite"}>{images[active].alt}</span>
          <span className="flex shrink-0 items-center gap-3">
            {total > 1 && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="grid h-8 w-8 place-items-center rounded-[3px] border border-line text-ink transition-colors hover:border-ink"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
            )}
            <span className="font-medium text-xs">
              {active + 1} / {total}
            </span>
          </span>
        </figcaption>
      </figure>

      {total > 1 && (
        <div
          ref={thumbsRef}
          className="mt-4 flex snap-x gap-3 overflow-x-auto pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible sm:pb-0"
        >
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show photo ${i + 1}: ${img.alt}`}
              aria-current={i === active}
              className={`aspect-[4/3] w-24 shrink-0 snap-start overflow-hidden border-2 transition-[border-color,opacity] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue sm:w-auto ${
                i === active ? "border-red" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <img src={img.src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
