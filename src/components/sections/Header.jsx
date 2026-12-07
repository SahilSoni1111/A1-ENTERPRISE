import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import LogoPlaceholder from "../ui/LogoPlaceholder";
import { navLinks, headerCta } from "../../data/siteContent";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when resizing up to desktop.
  useEffect(() => {
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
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

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-white/95 shadow-[0_8px_30px_-12px_rgba(16,47,80,0.18)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <a href="#home" aria-label="Go to top" className="shrink-0">
          <LogoPlaceholder variant={solid ? "light" : "dark"} />
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative rounded-md px-3 py-2 text-[15px] font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                solid ? "text-navy/80 after:bg-royal hover:text-royal" : "text-white/85 after:bg-white hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={headerCta.href}
            className={`group hidden items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-300 sm:inline-flex ${
              solid ? "bg-royal text-white shadow-lg shadow-royal/25 hover:bg-corporate" : "bg-white text-navy hover:bg-sky"
            }`}
          >
            {headerCta.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid h-11 w-11 place-items-center rounded-lg transition-colors xl:hidden ${
              solid ? "text-navy hover:bg-sky" : "text-white hover:bg-white/10"
            }`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        className={`overflow-y-auto bg-white transition-all duration-300 xl:hidden ${
          open ? "max-h-[calc(100dvh-5rem)] border-t border-navy/10 opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <Container className="py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-navy/5 py-3.5 text-base font-medium text-navy hover:text-royal"
              >
                {link.label}
                <ArrowRight className="h-4 w-4 text-navy/30" />
              </a>
            ))}
          </nav>
          <a
            href={headerCta.href}
            onClick={() => setOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-royal px-5 py-3.5 font-semibold text-white hover:bg-corporate"
          >
            {headerCta.label}
            <ArrowRight className="h-4 w-4" />
          </a>
        </Container>
      </div>
    </header>
  );
}
