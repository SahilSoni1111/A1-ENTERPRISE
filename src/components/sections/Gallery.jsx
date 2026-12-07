import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { gallery, gallerySection } from "../../data/siteContent";

// Tile sizes on large screens (repeats every 8 images → fills a 4×3 grid).
const pattern = ["lg:col-span-2 lg:row-span-2", "", "lg:row-span-2", "", "", "", "", ""];

// Mobile (2 columns): first tile is full width; the last tile also goes
// full width when needed so the grid never ends with an empty gap.
const mobileSpan = (i, total) => {
  if (i === 0) return "col-span-2";
  if (i === total - 1 && (total - 1) % 2 === 1) return "col-span-2 lg:col-span-1";
  return "";
};

export default function Gallery() {
  const [active, setActive] = useState(null);
  const total = gallery.length;

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(() => setActive((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setActive((i) => (i + 1) % total), [total]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, prev, next]);

  return (
    <section id="gallery" className="bg-paper py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading index="07" eyebrow={gallerySection.eyebrow} title={gallerySection.title} description={gallerySection.description} />

        <div className="mt-12 grid auto-rows-[12rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] lg:grid-cols-4 lg:auto-rows-[13rem]">
          {gallery.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 50} className={`${mobileSpan(i, total)} ${pattern[i % pattern.length]}`}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group relative block h-full w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
                aria-label={`Open ${item.title}`}
              >
                <ImagePlaceholder src={item.image} alt={item.title} label="Gallery Image" className="h-full w-full" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-ink px-4 py-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <p className="truncate text-sm font-semibold text-white">{item.title}</p>
                  <Maximize2 className="h-4 w-4 shrink-0 text-yellow" />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 sm:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={gallery[active].title}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-[3px] bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-[3px] bg-white/10 text-white hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-[3px] bg-white/10 text-white hover:bg-white/20 sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <figure className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            {gallery[active].image ? (
              <img
                src={gallery[active].image}
                alt={gallery[active].title}
                className="max-h-[75vh] w-full object-contain"
              />
            ) : (
              <ImagePlaceholder label="Gallery Image" variant="dark" className="aspect-[16/10] w-full" />
            )}
            <figcaption className="mt-4 flex items-center justify-between text-white">
              <span className="font-display font-bold">{gallery[active].title}</span>
              <span className="font-mono text-xs text-white/60">
                {active + 1} / {total}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
