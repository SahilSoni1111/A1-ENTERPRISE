import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { features, whyChooseUsSection } from "../../data/siteContent";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-sky/60 py-20 sm:py-24 lg:py-32">
      <div className="bg-grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <Container className="relative">
        <SectionHeading
          eyebrow={whyChooseUsSection.eyebrow}
          title={whyChooseUsSection.title}
          description={whyChooseUsSection.description}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {features.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={i} delay={(i % 3) * 100} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white bg-white p-7 shadow-[var(--shadow-card)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card-hover)] sm:p-8">
                <span className="absolute right-6 top-5 font-display text-5xl font-extrabold text-sky transition-colors duration-500 group-hover:text-royal/10">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative grid h-14 w-14 place-items-center rounded-xl bg-sky text-royal transition-all duration-500 group-hover:bg-royal group-hover:text-white">
                  {Icon && <Icon className="h-7 w-7" strokeWidth={1.75} />}
                </span>
                <h3 className="relative mt-6 text-xl font-bold text-navy">{title}</h3>
                <p className="relative mt-2 leading-relaxed text-navy/60">{text}</p>
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-corporate to-royal transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
