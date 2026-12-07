import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { hero } from "../../data/siteContent";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy pb-24 pt-32 lg:pb-32 lg:pt-44">
      {/* Background decoration */}
      <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]" />
      <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-royal/30 blur-[120px]" />
      <div className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-corporate/30 blur-[120px]" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Text */}
        <div className="lg:col-span-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky">
              <Sparkles className="h-3.5 w-3.5" />
              {hero.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.6rem]">
              {hero.title}
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">{hero.description}</p>
          </Reveal>
          <Reveal delay={300} className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button href={hero.primaryCta.href} size="lg" icon={ArrowRight}>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} size="lg" variant="outlineLight">
              {hero.secondaryCta.label}
            </Button>
          </Reveal>
          <Reveal delay={400}>
            <ul className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:flex-wrap sm:gap-x-8">
              {hero.highlights.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm font-medium text-white/80">
                  <CheckCircle2 className="h-4 w-4 text-royal" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Image */}
        <Reveal delay={200} className="relative lg:col-span-6">
          <div className="absolute -right-3 -top-3 hidden h-full w-full rounded-3xl border border-white/15 sm:block lg:-right-5 lg:-top-5" />
          <ImagePlaceholder
            src={hero.image}
            label="Hero Image"
            hint={hero.imageHint}
            variant="dark"
            className="relative aspect-[4/3] rounded-3xl shadow-2xl shadow-black/30 ring-1 ring-white/10"
          />
          {/* Floating card */}
          <div className="absolute -bottom-8 left-4 flex items-center gap-4 rounded-2xl bg-white p-4 pr-6 shadow-2xl shadow-navy/40 sm:-left-6 sm:p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sky text-royal">
              <Sparkles className="h-6 w-6" />
            </span>
            <div>
              <p className="font-display text-base font-bold text-navy">{hero.floatingCard.title}</p>
              <p className="text-sm text-navy/60">{hero.floatingCard.text}</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
