import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import LogoPlaceholder from "../ui/LogoPlaceholder";
import LanguageSwitcher from "../ui/LanguageSwitcher";
import { currentLang } from "../../i18n";

// Indian-language menu words are longer: show the full menu only on wider screens.
const wide = currentLang === "en" ? "xl" : "2xl";
import { navLinks, headerCta } from "../../data/siteContent";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when resizing up to desktop.
  useEffect(() => {
    const onResize = () => window.innerWidth >= (wide === "xl" ? 1280 : 1536) && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled || open ? "shadow-[0_1px_0_var(--color-line)]" : ""
      }`}
    >
      <div className="brand-band h-1" aria-hidden="true" />
      <Container className="flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#home" aria-label="Go to top" className="shrink-0">
          <LogoPlaceholder />
        </a>

        <nav aria-label="Main navigation" className={`hidden items-center gap-6 ${wide === "xl" ? "xl:flex" : "2xl:flex"}`}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap text-[15px] font-medium text-ink/75 transition-colors hover:text-red"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <a
            href={headerCta.href}
            className="hidden items-center gap-2 whitespace-nowrap rounded-[3px] bg-red px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-dark sm:inline-flex"
          >
            {headerCta.label}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid h-11 w-11 place-items-center rounded-[3px] text-ink transition-colors hover:bg-skin ${wide === "xl" ? "xl:hidden" : "2xl:hidden"}`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        className={`overflow-y-auto bg-white transition-[max-height,opacity] duration-300 ${wide === "xl" ? "xl:hidden" : "2xl:hidden"} ${
          open ? "max-h-[calc(100dvh-4.75rem)] border-t border-line opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <Container className="py-3">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line py-3.5 text-base font-medium text-ink hover:text-red"
              >
                {link.label}
                <ArrowRight className="h-4 w-4 text-ink/30" />
              </a>
            ))}
          </nav>
          <a
            href={headerCta.href}
            onClick={() => setOpen(false)}
            className="mt-5 mb-2 flex items-center justify-center gap-2 rounded-[3px] bg-red px-5 py-3.5 font-semibold text-white hover:bg-red-dark"
          >
            {headerCta.label}
          </a>
        </Container>
      </div>
    </header>
  );
}
