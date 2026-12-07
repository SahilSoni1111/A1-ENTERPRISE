import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { about } from "../../data/siteContent";
import { Rangoli } from "../ui/Folk";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Images */}
        <Reveal className="relative grid grid-cols-5 gap-3 self-start lg:col-span-6">
          <Rangoli className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 text-yellow/60" />
          <ImagePlaceholder
            src={about.image}
            alt={about.imageAlt}
            label="About Image"
            className="col-span-3 row-span-2 aspect-[3/4]"
          />
          <ImagePlaceholder
            src={about.secondaryImage}
            alt={about.secondaryImageAlt}
            label="Image"
            className="col-span-2 aspect-square"
          />
          <div className="col-span-2 flex flex-col justify-end bg-ink p-5 text-white">
            <p className="font-display text-lg font-bold leading-tight">{about.badge.title}</p>
            <p className="mt-1 text-sm text-white/60">{about.badge.text}</p>
            <span className="brand-band mt-4 block h-1 w-12" aria-hidden="true" />
          </div>
        </Reveal>

        {/* Text */}
        <div className="lg:col-span-6 lg:pt-4">
          <SectionHeading index="01" eyebrow={about.eyebrow} title={about.title} />
          <Reveal delay={80} className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={160}>
            <ul className="mt-8 grid border-t border-line sm:grid-cols-2">
              {about.points.map((point, i) => (
                <li key={i} className="flex items-center gap-3 border-b border-line py-3.5 font-medium text-ink">
                  <span className="h-1.5 w-1.5 shrink-0 bg-red" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={240} className="mt-10">
            <Button href={about.cta.href} variant="dark" size="lg" icon={ArrowRight}>
              {about.cta.label}
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
