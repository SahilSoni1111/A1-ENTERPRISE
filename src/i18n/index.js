/* Language switching.
   The chosen language is kept in localStorage (or ?lang=xx in the URL).
   Each language file overrides the English text in siteContent.js;
   anything it leaves out stays in English. */
import hi from "./hi";
import mr from "./mr";
import te from "./te";
import kn from "./kn";
import ta from "./ta";

export const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "mr", label: "मराठी" },
  { code: "te", label: "తెలుగు" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "ta", label: "தமிழ்" },
];

const translations = { hi, mr, te, kn, ta };
const KEY = "a1-lang";

function readLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    const code = fromUrl || window.localStorage.getItem(KEY) || "en";
    return languages.some((l) => l.code === code) ? code : "en";
  } catch {
    return "en";
  }
}

export const currentLang = readLang();
if (typeof document !== "undefined") document.documentElement.lang = currentLang;

export function setLang(code) {
  const url = new URL(window.location.href);
  try {
    window.localStorage.setItem(KEY, code);
    url.searchParams.delete("lang");
  } catch {
    // Storage blocked (private mode): carry the choice in the URL instead
    url.searchParams.set("lang", code);
  }
  // location.replace() to the same URL with a #hash only scrolls, it does
  // not reload, so reload explicitly when the address is unchanged.
  if (url.href === window.location.href) window.location.reload();
  else window.location.replace(url.href);
}

/* Copy text from `src` onto `target` in place. Arrays merge item by item. */
function merge(target, src) {
  for (const key of Object.keys(src)) {
    const value = src[key];
    if (value && typeof value === "object" && target[key] && typeof target[key] === "object") {
      merge(target[key], value);
    } else if (value !== undefined) {
      target[key] = value;
    }
  }
}

export function applyTranslations(content) {
  const t = translations[currentLang];
  if (t) merge(content, t);
}
