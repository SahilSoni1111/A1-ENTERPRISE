import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Languages } from "lucide-react";
import { currentLang, languages, setLang } from "../../i18n";
import { ui } from "../../data/siteContent";

/** Language menu: English, Hindi, Marathi, Telugu, Kannada, Tamil. */
export default function LanguageSwitcher({ className = "" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = languages.find((l) => l.code === currentLang) ?? languages[0];

  useEffect(() => {
    if (!open) return;
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${ui.language}: ${current.label}`}
        className="inline-flex h-11 items-center gap-1.5 rounded-[3px] border border-line px-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
      >
        <Languages className="h-4 w-4 text-red" />
        {current.label}
        <ChevronDown className={`h-4 w-4 text-ink/40 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={ui.language}
          className="absolute right-0 top-full z-10 mt-2 w-44 border border-line bg-white py-1 shadow-lg shadow-ink/10"
        >
          {languages.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === current.code}>
              <button
                type="button"
                lang={l.code}
                onClick={() => (l.code === current.code ? setOpen(false) : setLang(l.code))}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-[15px] hover:bg-skin-light ${
                  l.code === current.code ? "font-semibold text-red" : "text-ink"
                }`}
              >
                {l.label}
                {l.code === current.code && <Check className="h-4 w-4" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
