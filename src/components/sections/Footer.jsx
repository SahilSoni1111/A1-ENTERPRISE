import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import LogoPlaceholder from "../ui/LogoPlaceholder";
import { company, navLinks, headerCta, products, contact, footer } from "../../data/siteContent";

function FooterHeading({ children }) {
  return <h4 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-white/50">{children}</h4>;
}

const linkClass = "text-white/75 transition-colors hover:text-yellow";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white">
      <div className="motif-band" aria-hidden="true" />
      {/* CTA band */}
      <div className="gond-dots bg-yellow text-ink">
        <Container className="flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
          <div>
            {footer.ctaLocal && (
              <p lang="hi" className="font-deva text-xl text-red">
                {footer.ctaLocal}
              </p>
            )}
            <h3 className="mt-1 text-2xl font-extrabold sm:text-3xl">{footer.ctaTitle}</h3>
            <p className="mt-2 text-ink/75">{footer.ctaText}</p>
          </div>
          <a
            href={headerCta.href}
            className="inline-flex shrink-0 items-center gap-2 rounded-[3px] bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-red"
          >
            {headerCta.label}
            <ArrowRight className="h-4 w-4" />
          </a>
        </Container>
      </div>

      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        {/* Brand */}
        <div className="lg:col-span-4">
          <LogoPlaceholder variant="dark" />
          <p className="mt-6 max-w-sm leading-relaxed text-white/60">{company.shortDescription}</p>
        </div>

        {/* Quick links */}
        <div className="lg:col-span-2">
          <FooterHeading>{footer.quickLinksTitle}</FooterHeading>
          <ul className="mt-5 space-y-2.5">
            {[...navLinks, headerCta].map((link) => (
              <li key={link.label}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Product links */}
        <div className="lg:col-span-3">
          <FooterHeading>{footer.productLinksTitle}</FooterHeading>
          <ul className="mt-5 space-y-2.5">
            {products.map((p) => (
              <li key={p.id}>
                <a href={p.href} className={linkClass}>
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <FooterHeading>{footer.contactTitle}</FooterHeading>
          <ul className="mt-5 space-y-3.5">
            {contact.details.map(({ icon: Icon, label, entries }) => (
              <li key={label} className="flex items-start gap-3 text-white/75">
                {Icon && <Icon className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />}
                <span className="min-w-0 space-y-1">
                  {entries.map(({ text, href }) =>
                    href ? (
                      <a key={text} href={href} className={`block break-all ${linkClass}`}>
                        {text}
                      </a>
                    ) : (
                      <span key={text} className="block">
                        {text}
                      </span>
                    )
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-sm text-white/50 sm:flex-row">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          {footer.bottomLinks.length > 0 && (
          <ul className="flex gap-6">
            {footer.bottomLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          )}
          <p>Countryside photos from Unsplash.</p>
        </Container>
      </div>
      <div className="brand-band h-1" aria-hidden="true" />
    </footer>
  );
}
