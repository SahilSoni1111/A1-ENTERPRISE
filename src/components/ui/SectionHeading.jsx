import Reveal from "./Reveal";

/**
 * Standard section intro: eyebrow, title and description.
 * align: "left" | "center"   tone: "light" (white bg) | "dark" (navy bg)
 */
export default function SectionHeading({ eyebrow, title, description, align = "center", tone = "light", className = "" }) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <Reveal className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] ${
            dark ? "text-sky/80" : "text-royal"
          }`}
        >
          <span className={`h-px w-8 ${dark ? "bg-sky/50" : "bg-royal"}`} />
          {eyebrow}
          {centered && <span className={`h-px w-8 ${dark ? "bg-sky/50" : "bg-royal"}`} />}
        </span>
      )}
      {title && (
        <h2
          className={`mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.75rem] ${
            dark ? "text-white" : "text-navy"
          }`}
        >
          {title}
        </h2>
      )}
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-white/70" : "text-navy/65"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
