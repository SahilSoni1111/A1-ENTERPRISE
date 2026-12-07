import { useState } from "react";
import { ArrowLeft, ArrowRight, Mail, ShieldCheck } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { contact } from "../../data/siteContent";

const email = contact.details.find((d) => d.label === "Email")?.value;

/** Full page for one product. Rendered at #/products/<slug>. */
export default function ProductDetail({ product }) {
  const { title, category, details } = product;
  const { summary, price, specs = [], applications = [], alsoAvailable, gallery = [] } = details;
  const [active, setActive] = useState(0);
  const current = gallery[active];

  const mailto = email
    ? `mailto:${email}?subject=${encodeURIComponent(`Enquiry: ${title}`)}`
    : "#contact";

  return (
    <article className="pt-[4.75rem]">
      {/* Breadcrumb */}
      <div className="border-b border-line bg-skin-light">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-muted">
            <a href="#home" className="hover:text-red">
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a href="#products" className="hover:text-red">
              Products
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-ink">{title}</span>
          </nav>
          <a href="#products" className="inline-flex items-center gap-2 font-medium text-ink hover:text-red">
            <ArrowLeft className="h-4 w-4" />
            All products
          </a>
        </Container>
      </div>

      <Container className="grid gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
        {/* Gallery */}
        <div className="lg:col-span-7">
          {current && (
            <figure>
              <div className="aspect-[16/10] bg-ink">
                <img src={current.src} alt={current.alt} className="h-full w-full object-contain" />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-muted">
                <span>{current.alt}</span>
                <span className="font-mono text-xs">
                  {active + 1} / {gallery.length}
                </span>
              </figcaption>
            </figure>
          )}
          {gallery.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {gallery.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show photo ${i + 1}`}
                  aria-current={i === active}
                  className={`aspect-[4/3] overflow-hidden border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue ${
                    i === active ? "border-red" : "border-transparent hover:border-ink/40"
                  }`}
                >
                  <img src={img.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted">{category}</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] text-ink sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{summary}</p>

          {price && (
            <div className="mt-8 border-2 border-ink">
              <div className="flex items-baseline gap-3 px-6 pb-4 pt-5">
                <span className="font-display text-5xl font-extrabold text-red">{price.amount}</span>
                <span className="font-medium text-ink">{price.unit}</span>
              </div>
              <p className="border-t border-ink/15 bg-skin-light px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink">
                {price.note}
              </p>
            </div>
          )}

          <p className="mt-5 flex items-center gap-3 bg-yellow px-4 py-3 font-semibold text-ink">
            <ShieldCheck className="h-5 w-5 shrink-0" />
            5-year warranty · Test certificate · Installation available
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" size="lg" icon={ArrowRight}>
              Send an enquiry
            </Button>
            {email && (
              <Button href={mailto} size="lg" variant="outline">
                <Mail className="h-4 w-4" />
                Email us
              </Button>
            )}
          </div>
          {email && <p className="mt-3 text-sm text-muted">{email}</p>}
        </div>
      </Container>

      {/* Specs + applications */}
      <section className="border-t border-line bg-skin-light py-14 lg:py-20">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Specifications</h2>
            <dl className="mt-6 border-t-2 border-ink bg-white">
              {specs.map((row) => (
                <div key={row.label} className="grid grid-cols-[10rem_1fr] border-b border-line px-5 py-4 sm:grid-cols-[13rem_1fr]">
                  <dt className="text-muted">{row.label}</dt>
                  <dd className="font-semibold text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Applications</h2>
            <ul className="mt-6 border-t-2 border-ink">
              {applications.map((item, i) => (
                <li key={item} className="flex items-baseline gap-4 border-b border-line py-4">
                  <span className="font-mono text-xs text-red">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-medium text-ink">{item}</span>
                </li>
              ))}
            </ul>
            {alsoAvailable && (
              <p className="mt-6 border-l-4 border-blue bg-white px-5 py-4 text-ink">{alsoAvailable}</p>
            )}
          </div>
        </Container>
      </section>
    </article>
  );
}
