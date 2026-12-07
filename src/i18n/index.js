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
  try {
    window.localStorage.setItem(KEY, code);
  } catch {
    /* private mode: the URL param below still works */
  }
  const url = new URL(window.location.href);
  url.searchParams.delete("lang");
  window.location.replace(url.toString());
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
