import { company } from "../../data/siteContent";

/**
 * Brand lock-up: round logo + company name.
 * variant: "light" (on white backgrounds) | "dark" (on ink backgrounds)
 * Set `showName={false}` to show the logo mark only.
 */
export default function LogoPlaceholder({ variant = "light", showName = true, className = "" }) {
  const dark = variant === "dark";
  const src = dark ? company.logoOnDark || company.logo : company.logo;

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {src ? (
        <img src={src} alt={`${company.name} logo`} className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" />
      ) : (
        <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-dashed border-current text-[10px] font-semibold">
          LOGO
        </span>
      )}
      {showName && (
        <span className="leading-none">
          <span className={`block font-display text-lg font-extrabold tracking-tight ${dark ? "text-white" : "text-ink"}`}>
            {company.wordmark}
          </span>
          <span
            className={`mt-1 block font-mono text-[10px] uppercase tracking-[0.22em] ${
              dark ? "text-white/55" : "text-muted"
            }`}
          >
            {company.wordmarkSub}
          </span>
        </span>
      )}
    </span>
  );
}
