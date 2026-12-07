import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { features, whyChooseUsSection } from "../../data/siteContent";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-blue py-20 sm:py-24 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            index="04"
            eyebrow={whyChooseUsSection.eyebrow}
            title={whyChooseUsSection.title}
            description={whyChooseUsSection.description}
            tone="dark"
            className="lg:sticky lg:top-28"
          />
        </div>

        <div className="grid gap-px bg-blue sm:grid-cols-2 lg:col-span-8">
          {features.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={i}
              delay={(i % 2) * 60}
              className="bg-white p-7 sm:p-8"
            >
              {Icon && <span className="grid h-12 w-12 place-items-center bg-yellow text-ink"><Icon className="h-6 w-6" strokeWidth={1.75} /></span>}
              <h3 className="mt-6 text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
