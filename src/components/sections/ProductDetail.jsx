import { ArrowLeft, ArrowRight, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import ProductGallery from "../ui/ProductGallery";
import { emails, mailLink, phones, ui, whatsappLink } from "../../data/siteContent";
import { Rangoli } from "../ui/Folk";

/** Full page for one product. Rendered at #/products/<slug>. */
export default function ProductDetail({ product }) {
  const { category, details } = product;
  const title = details.title || product.title;
  const { summary, price, highlight, overview = [], specs = [], applications = [], alsoAvailable, gallery = [] } = details;

  const enquiry = `Hello A1 Enterprise, I would like details about ${title}.`;
  const [mainPhone] = phones;

  return (
    <article className="pt-[4.75rem]">
      {/* Breadcrumb */}
      <div className="border-b border-line bg-skin-light">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-muted">
            <a href="#home" className="hover:text-red">
              {ui.home}
            </a>
            <span aria-hidden="true">/</span>
            <a href="#products" className="hover:text-red">
              {ui.products}
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-ink">{title}</span>
          </nav>
          <a href="#products" className="inline-flex items-center gap-2 font-medium text-ink hover:text-red">
            <ArrowLeft className="h-4 w-4" />
            {ui.allProducts}
          </a>
        </Container>
      </div>

      <Container className="grid gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
        {/* Gallery */}
        <div className="min-w-0 lg:col-span-7">
          <ProductGallery images={gallery} />
        </div>

        {/* Summary */}
        <div className="min-w-0 lg:col-span-5">
          <p className=" text-xs font-medium text-muted">{category}</p>
          <h1 className="mt-3 text-4xl leading-[1.05] text-ink sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{summary}</p>

          {price && (
            <div className="mt-8 border-2 border-ink">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-6 pb-4 pt-5">
                <span className="font-display text-5xl text-red">{price.amount}</span>
                <span className="font-medium text-ink">{price.unit}</span>
                {price.tax && (
                  <span className="rounded-[3px] bg-ink px-2 py-0.5 text-sm font-semibold text-white">{price.tax}</span>
                )}
              </div>
              <p className="border-t border-ink/15 bg-skin-light px-6 py-3 font-medium text-xs text-ink">
                {price.note}
              </p>
            </div>
          )}

          {highlight && (
            <p className="mt-5 flex items-center gap-3 bg-yellow px-4 py-3 font-semibold text-ink">
              <ShieldCheck className="h-5 w-5 shrink-0" />
              {highlight}
            </p>
          )}

          {/* Enquiry */}
          <div className="mt-8">
            <p className="font-semibold text-ink">{ui.forDetails}</p>
            {mainPhone && (
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button href={whatsappLink(mainPhone.number, enquiry)} target="_blank" rel="noopener noreferrer" size="lg">
                  <MessageCircle className="h-4 w-4" />
                  {ui.whatsappUs}
                </Button>
                <Button href={`tel:${mainPhone.number}`} size="lg" variant="outline">
                  <Phone className="h-4 w-4" />
                  {ui.callNow}
                </Button>
                <Button href={mailLink(`Enquiry: ${title}`, enquiry)} size="lg" variant="outline">
                  <Mail className="h-4 w-4" />
                  {ui.emailUs}
                </Button>
              </div>
            )}

            <dl className="mt-5 grid gap-3 border-t border-line pt-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-medium text-xs text-muted">{ui.callWhatsapp}</dt>
                {phones.map((p) => (
                  <dd key={p.number} className="mt-1">
                    <a href={`tel:${p.number}`} className="font-medium text-ink hover:text-red">
                      {p.display}
                    </a>
                  </dd>
                ))}
              </div>
              <div className="min-w-0">
                <dt className="font-medium text-xs text-muted">{ui.email}</dt>
                {emails.map((e) => (
                  <dd key={e} className="mt-1">
                    <a
                      href={`mailto:${e}?subject=${encodeURIComponent(`Enquiry: ${title}`)}`}
                      className="inline-flex items-center gap-1.5 break-all font-medium text-ink hover:text-red"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-muted" />
                      {e}
                    </a>
                  </dd>
                ))}
              </div>
            </dl>

            <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-red hover:underline">
              {ui.orSendForm}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>

      {/* Overview write-up */}
      {overview.length > 0 && (
        <section className="border-t border-line py-14 lg:py-20">
          <Container className="grid gap-8 lg:grid-cols-12">
            <h2 className="text-2xl text-ink sm:text-3xl lg:col-span-4">{ui.aboutProduct.replace("{title}", title)}</h2>
            <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink/80 lg:col-span-8">
              {overview.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Specs + applications */}
      <section className="border-t border-line bg-skin-light py-14 lg:py-20">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="text-2xl text-ink sm:text-3xl">{ui.specifications}</h2>
            <dl className="mt-6 border-t-2 border-ink bg-white">
              {specs.map((row) => (
                <div key={row.label} className="grid grid-cols-[10rem_1fr] border-b border-line px-5 py-4 sm:grid-cols-[13rem_1fr]">
                  <dt className="text-muted">{row.label}</dt>
                  <dd className="font-semibold text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <h2 className="text-2xl text-ink sm:text-3xl">{ui.applications}</h2>
            <ul className="mt-6 border-t-2 border-ink">
              {applications.map((item, i) => (
                <li key={item} className="flex items-baseline gap-4 border-b border-line py-4">
                  <Rangoli className="h-4 w-4 shrink-0 translate-y-0.5 text-red" />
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
