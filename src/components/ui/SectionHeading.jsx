import Reveal from "./Reveal";
import { Rangoli } from "./Folk";

/**
 * Section intro: small label, title and description.
 * align: "left" | "center"   tone: "light" (white bg) | "dark" (ink bg)
 * `index` (optional) prints a section number before the label, e.g. "02".
 */
export default function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <Reveal className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && (
        <p
          className={`flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.16em] ${
            centered ? "justify-center" : ""
          } ${dark ? "text-white/60" : "text-muted"}`}
        >
          {index && <span className={dark ? "text-yellow" : "text-red"}>{index}</span>}
          {index && <Rangoli className={`h-4 w-4 ${dark ? "text-yellow/70" : "text-red/70"}`} />}
          {eyebrow}
        </p>
      )}
      {title && (
        <h2
          className={`mt-4 text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[2.6rem] ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
      )}
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-white/65" : "text-muted"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
