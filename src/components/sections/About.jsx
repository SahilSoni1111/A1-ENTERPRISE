import { ArrowRight, Check, Award } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { about } from "../../data/siteContent";

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Images */}
        <Reveal className="relative pb-10 pr-10 sm:pb-14 sm:pr-14">
          <div className="bg-grid-light absolute -left-4 -top-4 h-40 w-40 rounded-3xl sm:-left-6 sm:-top-6 sm:h-56 sm:w-56" />
          <ImagePlaceholder
            src={about.image}
            label="About Image"
            hint="Recommended 1200 × 1400"
            className="relative aspect-[6/7] rounded-3xl shadow-[var(--shadow-card)]"
          />
          <div className="absolute bottom-0 right-0 w-[45%] rounded-2xl border-[6px] border-white bg-white shadow-[var(--shadow-card-hover)] sm:border-8">
            <ImagePlaceholder src={about.secondaryImage} label="Image" className="aspect-square rounded-xl" />
          </div>
          <div className="absolute left-4 top-6 flex items-center gap-3 rounded-xl bg-navy px-4 py-3 text-white shadow-xl sm:left-6">
            <Award className="h-6 w-6 text-sky" />
            <div className="leading-tight">
              <p className="font-display text-sm font-bold">{about.badge.title}</p>
              <p className="text-xs text-white/60">{about.badge.text}</p>
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <div>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} align="left" />
          <Reveal delay={100} className="mt-6 space-y-4 text-base leading-relaxed text-navy/65 sm:text-lg">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={200}>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {about.points.map((point, i) => (
                <li key={i} className="flex items-center gap-3 font-medium text-navy">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sky text-royal">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={300} className="mt-10">
            <Button href={about.cta.href} variant="dark" size="lg" icon={ArrowRight}>
              {about.cta.label}
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
