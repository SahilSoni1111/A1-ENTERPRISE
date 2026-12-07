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
          <div className="kantha col-span-2 flex flex-col justify-end bg-red p-6 text-yellow/70">
            <p className="font-display text-2xl leading-tight text-white">{about.badge.title}</p>
            <p className="mt-1 text-sm text-white/85">{about.badge.text}</p>
          </div>
        </Reveal>

        {/* Text */}
        <div className="lg:col-span-6 lg:pt-4">
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          <Reveal delay={80} className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={160}>
            <ul className="mt-8 grid border-t border-line sm:grid-cols-2">
              {about.points.map((point, i) => (
                <li key={i} className="flex items-center gap-3 border-b border-line py-3.5 font-medium text-ink">
                  <Rangoli className="h-4 w-4 shrink-0 text-red" />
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
