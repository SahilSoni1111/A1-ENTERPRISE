import { useState } from "react";
import { CheckCircle2, ChevronDown, Mail, MessageCircle } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { Rangoli } from "../ui/Folk";
import { contact, countryside, emails, mailLink, phones, ui, whatsappLink } from "../../data/siteContent";

const inputClass =
  "w-full rounded-[3px] border border-line bg-white px-4 py-3 text-ink placeholder:text-ink/35 transition-colors focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/15";

function Field({ label, id, required, children }) {
  return (
    <label htmlFor={id} className="block">
      <span className="mb-2 block text-sm font-medium text-ink">
        {label}
        {required && <span className="text-red"> *</span>}
      </span>
      {children}
    </label>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(null); // "whatsapp" | "email"

  // No server needed: the enquiry opens in WhatsApp (our first number) or the visitor's
  // email app, ready to send. The button pressed decides which.
  const handleSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const line = (label, key) => (f.get(key) ? `${label}: ${f.get(key)}` : null);
    const message = [
      "Hello A1 Enterprise, I have an enquiry.",
      line("Name", "name"),
      line("Company", "company"),
      line("Phone", "phone"),
      line("Email", "email"),
      line("Product", "product"),
      line("Message", "message"),
    ]
      .filter(Boolean)
      .join("\n");
    if (e.nativeEvent.submitter?.value === "email") {
      const product = f.get("product");
      window.location.href = mailLink(product ? `Enquiry: ${product}` : "Enquiry from website", message);
      setSubmitted("email");
      return;
    }
    if (phones[0]) window.open(whatsappLink(phones[0].number, message), "_blank", "noopener");
    setSubmitted("whatsapp");
  };

  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading eyebrow={contact.eyebrow} title={contact.title} description={contact.description} />

        <div className="mt-12 grid border border-line lg:grid-cols-5">
          {/* Contact details */}
          <Reveal className="flex flex-col bg-ink p-7 text-white sm:p-10 lg:col-span-2">
            <h3 className="font-display text-3xl font-normal">{ui.contactInfo}</h3>
            <p className="mt-2 text-white/60">{ui.contactInfoText}</p>
            <ul className="mt-8 border-t border-white/15">
              {contact.details.map(({ icon: Icon, label, entries }) => (
                <li key={label} className="flex items-start gap-4 border-b border-white/15 py-4">
                  {Icon && <Icon className="mt-0.5 h-5 w-5 shrink-0 text-yellow" strokeWidth={1.75} />}
                  <div className="min-w-0">
                    <p className="font-medium text-xs text-white/50">{label}</p>
                    <ul className="mt-1 space-y-1.5">
                      {entries.map(({ text, href, whatsapp }) => (
                        <li key={text} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          {href ? (
                            <a href={href} className="break-all font-medium text-white hover:underline">
                              {text}
                            </a>
                          ) : (
                            <span className="font-medium text-white">{text}</span>
                          )}
                          {whatsapp && (
                            <a
                              href={whatsapp}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-[3px] border border-white/25 px-2 py-0.5 text-xs font-semibold text-white transition-colors hover:border-yellow hover:text-yellow"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              WhatsApp
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
            {countryside.contactPanel?.src && (
              <figure className="mt-10 lg:mt-auto">
                <img
                  src={countryside.contactPanel.src}
                  alt={countryside.contactPanel.alt}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
                <figcaption className="mt-2 text-[11px] text-white/45">
                  Photo:{" "}
                  <a href={countryside.contactPanel.credit.url} target="_blank" rel="noopener noreferrer" className="underline">
                    {countryside.contactPanel.credit.name}
                  </a>{" "}
                  / Unsplash
                </figcaption>
              </figure>
            )}
          </Reveal>

          {/* Inquiry form */}
          <Reveal delay={80} className="relative overflow-hidden bg-skin-light p-7 sm:p-10 lg:col-span-3">
            <Rangoli className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 text-red/10" />
            <h3 className="relative font-display text-3xl font-normal text-ink">{ui.sendEnquiry}</h3>
            <p className="relative mt-2 text-muted">{ui.sendEnquiryText}</p>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label={ui.fieldName} id="name" required>
                <input id="name" name="name" type="text" required placeholder={ui.placeholderName} className={inputClass} />
              </Field>
              <Field label={ui.fieldCompany} id="company">
                <input id="company" name="company" type="text" placeholder={ui.placeholderCompany} className={inputClass} />
              </Field>
              <Field label={ui.fieldPhone} id="phone" required>
                <input id="phone" name="phone" type="tel" required placeholder={ui.placeholderPhone} className={inputClass} />
              </Field>
              <Field label={ui.fieldEmail} id="email">
                <input id="email" name="email" type="email" placeholder="you@example.com" className={inputClass} />
              </Field>
              <div className="sm:col-span-2">
                <Field label={ui.fieldProduct} id="product">
                  <div className="relative">
                    <select id="product" name="product" defaultValue="" className={`${inputClass} appearance-none pr-10`}>
                      <option value="" disabled>
                        {ui.selectProduct}
                      </option>
                      {contact.productOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      <option value={ui.other}>{ui.other}</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" />
                  </div>
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label={ui.fieldMessage} id="message" required>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder={ui.placeholderMessage}
                    className={`${inputClass} resize-y`}
                  />
                </Field>
              </div>
              <div className="flex flex-col gap-4 sm:col-span-2">
                <p className="text-sm text-muted">{ui.required}</p>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <button
                    type="submit"
                    value="whatsapp"
                    className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-red px-7 py-3.5 font-semibold text-white transition-colors hover:bg-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {contact.submitLabel}
                  </button>
                  <button
                    type="submit"
                    value="email"
                    className="inline-flex items-center justify-center gap-2 rounded-[3px] border border-ink/25 px-7 py-3.5 font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
                  >
                    <Mail className="h-4 w-4" />
                    {contact.emailLabel}
                  </button>
                </div>
              </div>
            </form>

            {submitted && (
              <div
                className="mt-6 flex items-start gap-3 border-l-4 border-blue bg-white p-4 text-sm text-ink"
                role="status"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue" />
                {submitted === "email" ? (
                  <p className="min-w-0">
                    {contact.emailSuccessMessage} {emails.map((address, i) => (
                      <span key={address}>
                        {i > 0 && ", "}
                        <a href={`mailto:${address}`} className="break-all font-medium underline hover:text-red">
                          {address}
                        </a>
                      </span>
                    ))}
                  </p>
                ) : (
                  contact.successMessage
                )}
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
