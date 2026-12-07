import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { applications, applicationsSection } from "../../data/siteContent";

export default function Applications() {
  return (
    <section id="applications" className="py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          index="03"
          eyebrow={applicationsSection.eyebrow}
          title={applicationsSection.title}
          description={applicationsSection.description}
        />

        <div className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {applications.map((app, i) => (
            <Reveal key={app.id} delay={(i % 3) * 60} as="figure">
              <ImagePlaceholder src={app.image} alt={app.title} label="Application Image" className="aspect-[3/2]" />
              <figcaption className="mt-4 flex gap-4 border-t-2 border-ink pt-4">
                <span className="font-mono text-xs text-red">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-display text-lg font-bold text-ink">{app.title}</span>
                  <span className="mt-1 block text-sm text-muted">{app.text}</span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
