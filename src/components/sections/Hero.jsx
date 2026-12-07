import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { hero } from "../../data/siteContent";

export default function Hero() {
  return (
    <section id="home" className="bg-paper pt-[4.75rem]">
      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        {/* Text */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <Reveal>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted">
              <span className="mr-3 inline-block h-2 w-2 rounded-full bg-red align-middle" />
              {hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.04] text-ink sm:text-6xl lg:text-[4.1rem]">
              {hero.title}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">{hero.description}</p>
          </Reveal>
          <Reveal delay={240} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={hero.primaryCta.href} size="lg" icon={ArrowRight}>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} size="lg" variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </Reveal>
        </div>

        {/* Image */}
        <Reveal delay={120} className="lg:col-span-6">
          <ImagePlaceholder
            src={hero.image}
            label="Hero Image"
            hint={hero.imageHint}
            className="aspect-[4/3] w-full"
          />
          <div className="flex items-center justify-between gap-4 border-x border-b border-line bg-white px-5 py-4">
            <p className="font-display font-bold text-ink">{hero.floatingCard.title}</p>
            <p className="text-sm text-muted">{hero.floatingCard.text}</p>
          </div>
        </Reveal>
      </Container>

      {/* Highlights strip */}
      <div className="border-t border-line bg-white">
        <Container>
          <ul className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {hero.highlights.map((item, i) => (
              <li key={i} className="flex items-baseline gap-3 py-5 sm:px-6 sm:first:pl-0">
                <span className="font-mono text-xs text-red">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-medium text-ink">{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
