import { useState } from "react";
import { Send, CheckCircle2, ChevronDown } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { contact } from "../../data/siteContent";

const inputClass =
  "w-full rounded-lg border border-navy/10 bg-mist px-4 py-3 text-navy placeholder:text-navy/40 transition-colors focus:border-royal focus:bg-white focus:outline-none focus:ring-4 focus:ring-royal/10";

function Field({ label, id, required, children }) {
  return (
    <label htmlFor={id} className="block">
      <span className="mb-2 block text-sm font-semibold text-navy">
        {label}
        {required && <span className="text-royal"> *</span>}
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
    <section id="contact" className="relative py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading eyebrow={contact.eyebrow} title={contact.title} description={contact.description} />

        <div className="mt-14 grid gap-8 lg:grid-cols-5 lg:gap-10">
          {/* Contact details */}
          <Reveal className="relative flex flex-col overflow-hidden rounded-3xl bg-navy p-7 text-white sm:p-10 lg:col-span-2">
            <div className="bg-grid-dark absolute inset-0 opacity-60" />
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-royal/30 blur-[90px]" />
            <div className="relative">
              <h3 className="text-2xl font-bold">Contact Information</h3>
              <p className="mt-2 text-white/60">Short supporting text placeholder.</p>
              <ul className="mt-8 space-y-6">
                {contact.details.map(({ icon: Icon, label, value, href }) => {
                  const content = (
                    <>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 text-sky ring-1 ring-white/10">
                        {Icon && <Icon className="h-5 w-5" />}
                      </span>
                      <span>
                        <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-white/50">{label}</span>
                        <span className="mt-1 block font-medium text-white">{value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a href={href} className="flex items-start gap-4 hover:text-sky">
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-start gap-4">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            <ImagePlaceholder
              src={contact.mapImage}
              label="Map / Location"
              hint="Replace with image or embedded map"
              variant="dark"
              className="relative mt-10 aspect-[16/9] rounded-2xl ring-1 ring-white/10 lg:mt-auto"
            />
          </Reveal>

          {/* Inquiry form */}
          <Reveal
            delay={100}
            className="rounded-3xl border border-navy/5 bg-white p-7 shadow-[var(--shadow-card-hover)] sm:p-10 lg:col-span-3"
          >
            <h3 className="text-2xl font-bold text-navy">Send an Inquiry</h3>
            <p className="mt-2 text-navy/60">Form introduction placeholder.</p>

            {submitted && (
              <div className="mt-6 flex items-start gap-3 rounded-lg border border-royal/20 bg-sky p-4 text-sm text-corporate" role="status">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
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
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/40" />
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
                <p className="text-xs text-navy/50">Fields marked * are required.</p>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-royal px-7 py-3.5 font-semibold text-white shadow-lg shadow-royal/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-corporate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
                >
                  {contact.submitLabel}
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
