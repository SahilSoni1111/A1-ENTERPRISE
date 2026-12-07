import { ImageIcon } from "lucide-react";

/**
 * Replaceable image slot.
 * - If `src` is set, renders the image (object-cover, fills the box).
 * - Otherwise renders a styled placeholder with a label.
 * Control size/shape with `className` (e.g. "aspect-[4/3] rounded-2xl").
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
      <div className={`overflow-hidden bg-mist ${className}`}>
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
        isDark ? "bg-gradient-to-br from-corporate/40 to-navy-deep text-white" : "bg-gradient-to-br from-sky to-mist text-corporate"
      } ${className}`}
    >
      <div className={`placeholder-stripes absolute inset-0 ${isDark ? "opacity-[0.07]" : "opacity-[0.08]"}`} />
      <div className="relative flex flex-col items-center gap-2 px-4 text-center">
        <span
          className={`grid h-12 w-12 place-items-center rounded-full ${
            isDark ? "bg-white/10 ring-1 ring-white/20" : "bg-white shadow-sm ring-1 ring-corporate/10"
          }`}
        >
          <ImageIcon className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">{label}</span>
        {hint && <span className={`text-[11px] ${isDark ? "text-white/60" : "text-corporate/60"}`}>{hint}</span>}
      </div>
    </div>
  );
}
