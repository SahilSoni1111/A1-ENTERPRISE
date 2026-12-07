import { company } from "../../data/siteContent";

/**
 * Logo slot. Shows your logo once `company.logo` is set in siteContent.js,
 * otherwise a clearly marked empty box.
 * variant: "light" (on white backgrounds) | "dark" (on navy backgrounds)
 */
export default function LogoPlaceholder({ variant = "light", className = "" }) {
  const src = variant === "dark" ? company.logoOnDark || company.logo : company.logo;

  if (src) {
    return <img src={src} alt={`${company.name} logo`} className={`h-10 w-auto sm:h-12 ${className}`} />;
  }

  const styles =
    variant === "dark"
      ? "border-white/40 text-white/80 bg-white/5"
      : "border-corporate/40 text-corporate bg-sky/60";

  return (
    <div
      className={`flex h-11 w-36 items-center justify-center rounded-lg border-2 border-dashed text-[11px] font-semibold uppercase tracking-[0.2em] sm:h-12 sm:w-44 ${styles} ${className}`}
      aria-label="Logo placeholder"
    >
      Your Logo
    </div>
  );
}
