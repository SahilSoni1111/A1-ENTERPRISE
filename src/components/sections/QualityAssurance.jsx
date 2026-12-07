import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { quality } from "../../data/siteContent";

export default function QualityAssurance() {
  const CertIcon = quality.certIcon;

  return (
    <section id="quality" className="py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading index="06" eyebrow={quality.eyebrow} title={quality.title} description={quality.description} />

        {/* Testing process */}
        <ol className="mt-12 grid border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
          {quality.steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              as="li"
              key={i}
              delay={i * 60}
              className="border-b border-line py-7 sm:pr-6 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-red">Step {String(i + 1).padStart(2, "0")}</span>
                {Icon && <Icon className="h-5 w-5 text-blue" strokeWidth={1.6} />}
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </ol>

        {/* Lab image + certifications */}
        <div className="mt-16 grid items-stretch gap-5 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <ImagePlaceholder src={quality.labImage} alt={quality.labImageAlt} label="Quality Image" className="h-full min-h-72" />
          </Reveal>

          <Reveal delay={80} className="border border-line bg-skin-light p-6 sm:p-8 lg:col-span-3">
            <h3 className="text-2xl font-bold text-ink">{quality.certificationsTitle}</h3>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {quality.certifications.map((cert) => (
                <li key={cert.name} className="flex gap-4 border border-line bg-white p-5">
                  {CertIcon && <CertIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue" strokeWidth={1.75} />}
                  <span>
                    <span className="block font-display text-lg font-bold text-ink">{cert.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{cert.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
