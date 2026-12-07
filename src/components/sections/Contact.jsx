import { useState } from "react";
import { CheckCircle2, ChevronDown, MessageCircle } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { contact } from "../../data/siteContent";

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
  const [submitted, setSubmitted] = useState(false);

  // TODO: connect to your backend / email service (e.g. Formspree, EmailJS, your own API).
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading index="08" eyebrow={contact.eyebrow} title={contact.title} description={contact.description} />

        <div className="mt-12 grid border border-line lg:grid-cols-5">
          {/* Contact details */}
          <Reveal className="flex flex-col bg-ink p-7 text-white sm:p-10 lg:col-span-2">
            <h3 className="text-2xl font-bold">Contact Information</h3>
            <p className="mt-2 text-white/60">For details, call or WhatsApp us, or send an email.</p>
            <ul className="mt-8 border-t border-white/15">
              {contact.details.map(({ icon: Icon, label, entries }) => (
                <li key={label} className="flex items-start gap-4 border-b border-white/15 py-4">
                  {Icon && <Icon className="mt-0.5 h-5 w-5 shrink-0 text-yellow" strokeWidth={1.75} />}
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">{label}</p>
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
            <ImagePlaceholder
              src={contact.mapImage}
              label="Map / Location"
              hint="Replace with image or embedded map"
              variant="dark"
              className="mt-10 aspect-[16/9] lg:mt-auto"
            />
          </Reveal>

          {/* Inquiry form */}
          <Reveal delay={80} className="bg-skin-light p-7 sm:p-10 lg:col-span-3">
            <h3 className="text-2xl font-bold text-ink">Send an Inquiry</h3>
            <p className="mt-2 text-muted">Form introduction placeholder.</p>

            {submitted && (
              <div
                className="mt-6 flex items-start gap-3 border-l-4 border-blue bg-white p-4 text-sm text-ink"
                role="status"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue" />
                {contact.successMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" id="name" required>
                <input id="name" name="name" type="text" required placeholder="Your name" className={inputClass} />
              </Field>
              <Field label="Company" id="company">
                <input id="company" name="company" type="text" placeholder="Company name" className={inputClass} />
              </Field>
              <Field label="Email Address" id="email" required>
                <input id="email" name="email" type="email" required placeholder="you@example.com" className={inputClass} />
              </Field>
              <Field label="Phone Number" id="phone">
                <input id="phone" name="phone" type="tel" placeholder="Phone number" className={inputClass} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Product of Interest" id="product">
                  <div className="relative">
                    <select id="product" name="product" defaultValue="" className={`${inputClass} appearance-none pr-10`}>
                      <option value="" disabled>
                        Select a product
                      </option>
                      {contact.productOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      <option value="other">Other</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" />
                  </div>
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Message" id="message" required>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Write your message"
                    className={`${inputClass} resize-y`}
                  />
                </Field>
              </div>
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted">Fields marked * are required.</p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-red px-7 py-3.5 font-semibold text-white transition-colors hover:bg-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
                >
                  {contact.submitLabel}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
