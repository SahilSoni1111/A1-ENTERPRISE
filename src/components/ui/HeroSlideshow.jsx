import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const INTERVAL = 5000;

/**
 * Hero photo slideshow: crossfades every 5 seconds with a slow zoom,
 * pauses on hover, and lets the visitor pick a slide.
 * slides: [{ image, alt, title, text, slug }]
 */
export default function HeroSlideshow({ slides }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearTimeout(t);
  }, [active, paused, slides.length]);

  const slide = slides[active];

  return (
    <div
      className="relative overflow-hidden bg-ink shadow-2xl shadow-black/40 ring-1 ring-white/15"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-[4/3] w-full">
        {slides.map((s, i) => (
          <img
            key={s.image}
            src={s.image}
            alt={i === active ? s.alt : ""}
            aria-hidden={i !== active}
            loading={i === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-cover ${i === active ? "scale-110 opacity-100" : "scale-100 opacity-0"}`}
            // Quick crossfade, slow zoom while the photo is showing
            style={{ transition: i === active ? "opacity 700ms ease-out, transform 6000ms ease-out" : "opacity 700ms ease-out, transform 700ms" }}
          />
        ))}
        {/* Darken the bottom so the caption sits on the photo like the rest of the hero */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent" />

        <a
          href={`#/products/${slide.slug}`}
          className="group absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6"
        >
          <span key={active} className="animate-[hero-caption_600ms_ease-out]">
            <span className="block font-display text-lg text-white sm:text-xl">{slide.title}</span>
            <span className="mt-1 block font-medium text-xs text-yellow">{slide.text}</span>
          </span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors group-hover:border-red group-hover:bg-red">
            <ArrowRight className="h-4 w-4" />
          </span>
        </a>
      </div>

      {/* Slide pickers with a progress bar on the active one */}
      <div className="grid gap-px bg-white/10" style={{ gridTemplateColumns: `repeat(${slides.length}, 1fr)` }}>
        {slides.map((s, i) => (
          <button
            key={s.image}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show ${s.title}`}
            aria-current={i === active}
            className={`relative h-12 overflow-hidden bg-ink px-3 text-left text-xs font-medium transition-colors ${
              i === active ? "text-white" : "text-white/45 hover:text-white/80"
            }`}
          >
            <span className="line-clamp-1">{s.title}</span>
            <span className="absolute inset-x-0 top-0 h-0.5 bg-white/10" />
            {i === active && (
              <span
                key={`${active}-${paused}`}
                className="absolute left-0 top-0 h-0.5 w-full origin-left bg-red"
                style={{
                  animation: paused ? "none" : `gallery-progress ${INTERVAL}ms linear forwards`,
                  transform: paused ? "scaleX(1)" : undefined,
                }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
