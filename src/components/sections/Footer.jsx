import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import LogoPlaceholder from "../ui/LogoPlaceholder";
import { company, navLinks, headerCta, products, contact, footer } from "../../data/siteContent";

function FooterHeading({ children }) {
  return (
    <h4 className="relative pb-3 text-base font-bold text-white after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-8 after:rounded-full after:bg-royal">
      {children}
    </h4>
  );
}

const linkClass = "group inline-flex items-center gap-2 text-white/60 transition-colors hover:text-white";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <Container className="flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
          <div>
            <h3 className="text-2xl font-extrabold sm:text-3xl">Call To Action Heading Placeholder</h3>
            <p className="mt-2 text-white/60">Short supporting text placeholder.</p>
          </div>
          <a
            href={headerCta.href}
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-royal px-7 py-3.5 font-semibold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-corporate"
          >
            {headerCta.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
          <ul className="mt-6 space-y-3">
            {[...navLinks, headerCta].map((link) => (
              <li key={link.label}>
                <a href={link.href} className={linkClass}>
                  <span className="h-px w-0 bg-royal transition-all duration-300 group-hover:w-3" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Product links */}
        <div className="lg:col-span-3">
          <FooterHeading>{footer.productLinksTitle}</FooterHeading>
          <ul className="mt-6 space-y-3">
            {products.map((p) => (
              <li key={p.id}>
                <a href={p.href} className={linkClass}>
                  <span className="h-px w-0 bg-royal transition-all duration-300 group-hover:w-3" />
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <FooterHeading>{footer.contactTitle}</FooterHeading>
          <ul className="mt-6 space-y-4">
            {contact.details.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-start gap-3 text-white/60">
                {Icon && <Icon className="mt-0.5 h-5 w-5 shrink-0 text-royal" />}
                <span>{value}</span>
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
          <ul className="flex gap-6">
            {footer.bottomLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
