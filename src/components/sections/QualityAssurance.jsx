import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { quality } from "../../data/siteContent";

export default function QualityAssurance() {
  const CertIcon = quality.certIcon;

  return (
    <section id="quality" className="py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading eyebrow={quality.eyebrow} title={quality.title} description={quality.description} />

        {/* Testing process */}
        <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-gradient-to-r from-transparent via-royal/40 to-transparent lg:block" />
          {quality.steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={i} delay={i * 100} className="relative text-center">
              <span className="relative mx-auto grid h-20 w-20 place-items-center rounded-full border border-sky bg-white text-royal shadow-[var(--shadow-card)]">
                {Icon && <Icon className="h-8 w-8" strokeWidth={1.6} />}
                <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-royal text-xs font-bold text-white ring-4 ring-white">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-6 text-lg font-bold text-navy">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-navy/60">{text}</p>
            </Reveal>
          ))}
        </div>

        {/* Lab image + certifications */}
        <div className="mt-20 grid items-stretch gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <ImagePlaceholder
              src={quality.labImage}
              label="Testing / Lab Image"
              hint="Recommended 1000 × 1000"
              className="h-full min-h-72 rounded-2xl"
            />
          </Reveal>

          <Reveal delay={100} className="rounded-2xl border border-navy/5 bg-mist p-6 sm:p-10 lg:col-span-3">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy text-white">
                {CertIcon && <CertIcon className="h-6 w-6" />}
              </span>
              <div>
                <h3 className="text-2xl font-bold text-navy">{quality.certificationsTitle}</h3>
                <p className="text-sm text-navy/60">{quality.certificationsDescription}</p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {quality.certifications.map((cert, i) => (
                <div
                  key={i}
                  className="group flex flex-col items-center rounded-xl border border-dashed border-corporate/25 bg-white p-4 text-center transition-all duration-300 hover:border-royal hover:shadow-[var(--shadow-card)]"
                >
                  <ImagePlaceholder
                    src={cert.image}
                    alt={cert.name}
                    label="Certificate"
                    className="aspect-[3/4] w-full rounded-lg"
                  />
                  <p className="mt-3 text-sm font-semibold text-navy">{cert.name}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
