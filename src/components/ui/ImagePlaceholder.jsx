/**
 * Replaceable image slot.
 * - If `src` is set, renders the image (object-cover, fills the box).
 * - Otherwise renders a plain placeholder with a label.
 * Control size/shape with `className` (e.g. "aspect-[4/3]").
 * variant: "light" | "dark"
 */
export default function ImagePlaceholder({
  src = "",
  alt = "",
  label = "Image",
  hint = "",
  variant = "light",
  className = "",
  imgClassName = "",
}) {
  if (src) {
    return (
      <div className={`overflow-hidden bg-stone ${className}`}>
        <img src={src} alt={alt || label} loading="lazy" className={`h-full w-full object-cover ${imgClassName}`} />
      </div>
    );
  }

  const isDark = variant === "dark";

  return (
    <div
      role="img"
      aria-label={`${label} placeholder`}
      className={`relative flex items-center justify-center overflow-hidden ${
        isDark ? "bg-ink-soft text-white/55" : "bg-stone text-ink/45"
      } ${className}`}
    >
      <div className="placeholder-stripes absolute inset-0 opacity-[0.07]" />
      <div className="relative flex flex-col items-center gap-1 px-4 text-center">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em]">{label}</span>
        {hint && <span className="font-mono text-[10px] opacity-70">{hint}</span>}
      </div>
    </div>
  );
}
