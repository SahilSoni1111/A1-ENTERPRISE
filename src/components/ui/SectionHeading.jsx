import Reveal from "./Reveal";
import { Rangoli } from "./Folk";

/**
 * Section intro: small label, title and description.
 * align: "left" | "center"   tone: "light" (white bg) | "dark" (ink bg)
 */
export default function SectionHeading({
  eyebrow,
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
          className={`flex items-center gap-2 text-[15px] font-semibold ${centered ? "justify-center" : ""} ${
            dark ? "text-yellow" : "text-red"
          }`}
        >
          <Rangoli className="h-5 w-5 shrink-0" />
          {eyebrow}
        </p>
      )}
      {title && (
        <h2
          className={`mt-3 text-3xl leading-[1.15] sm:text-4xl lg:text-[2.6rem] ${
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
