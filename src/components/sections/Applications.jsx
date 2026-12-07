import { ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { applications, applicationsSection } from "../../data/siteContent";

// Layout for the 6 tiles on large screens (first tile is featured / tall).
const layout = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
];

export default function Applications() {
  return (
    <section id="applications" className="py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow={applicationsSection.eyebrow}
          title={applicationsSection.title}
          description={applicationsSection.description}
        />

        <div className="mt-14 grid auto-rows-[15rem] gap-5 sm:grid-cols-2 lg:auto-rows-[16rem] lg:grid-cols-4">
          {applications.map((app, i) => (
            <Reveal
              key={app.id}
              delay={(i % 3) * 100}
              className={`group relative overflow-hidden rounded-2xl ${layout[i] ?? ""}`}
            >
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                <ImagePlaceholder src={app.image} alt={app.title} label="Application Image" className="h-full w-full" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <span className="text-xs font-bold tracking-[0.2em] text-sky/80">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1 text-xl font-bold text-white">{app.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{app.text}</p>
                </div>
                <span className="grid h-10 w-10 shrink-0 translate-y-2 place-items-center rounded-full bg-white text-navy opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
