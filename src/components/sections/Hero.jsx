import { ArrowRight, MessageCircle } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import HeroSlideshow from "../ui/HeroSlideshow";
import { Toran, WarliBand } from "../ui/Folk";
import { currentLang } from "../../i18n";
import { hero, products, phones, whatsappLink, countryside } from "../../data/siteContent";

const whatsapp = phones[0] ? whatsappLink(phones[0].number, "Hello A1 Enterprise, I would like to know your prices.") : "#contact";

export default function Hero() {
  const priced = products.filter((p) => p.details?.price);

  return (
    <section id="home" className="bg-skin pt-[4.75rem]">
      <div className="relative overflow-hidden bg-ink">
        {/* Countryside backdrop; the product photo on the right stays the focus. */}
        <img
          src={countryside.hero.src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40" />
        <Toran className="absolute inset-x-0 top-0 z-10" />
      <Container className="relative grid gap-12 pb-14 pt-20 sm:pb-20 sm:pt-24 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-24">
        {/* Text */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <Reveal>
            <p className=" text-xs font-medium text-white/70">
              <span className="mr-3 inline-block h-2 w-2 rounded-full bg-red align-middle" />
              {hero.eyebrow}
            </p>
          </Reveal>
          {hero.localLine && (
            <Reveal delay={60}>
              <p lang="hi" className="mt-6 font-deva text-2xl text-yellow sm:text-[1.7rem]">
                {hero.localLine}
              </p>
            </Reveal>
          )}
          <Reveal delay={100}>
            <h1
              className={`mt-3 text-white ${
                currentLang === "en"
                  ? "text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.1rem]"
                  : "text-[2rem] sm:text-[2.6rem] lg:text-[2.9rem]"
              }`}
            >
              {hero.title}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">{hero.description}</p>
          </Reveal>
          <Reveal delay={240} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={hero.primaryCta.href} size="lg" icon={ArrowRight}>
              {hero.primaryCta.label}
            </Button>
            <Button href={whatsapp} target="_blank" rel="noopener noreferrer" size="lg" variant="outlineLight">
              <MessageCircle className="h-4 w-4" />
              {hero.secondaryCta.label}
            </Button>
          </Reveal>
        </div>

        {/* Image */}
        <Reveal delay={120} className="lg:col-span-6">
          <HeroSlideshow slides={hero.slides} />
        </Reveal>
      </Container>
        {countryside.hero.credit && (
          <p className="absolute bottom-2 right-3 text-[11px] text-white/55">
            Background: {countryside.hero.place}. Photo:{" "}
            <a href={countryside.hero.credit.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
              {countryside.hero.credit.name}
            </a>{" "}
            / Unsplash
          </p>
        )}
      </div>

      <WarliBand />

      {/* Rates strip: one cell per priced product */}
      <div className="bg-white">
        <Container>
          <ul className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {priced.map((p) => (
              <li key={p.id}>
                <a href={p.href} className="group flex items-center justify-between gap-4 py-5 sm:px-6 sm:first:pl-0">
                  <span>
                    <span className="block font-display text-ink group-hover:text-red">{p.title}</span>
                    <span className="mt-0.5 block text-sm text-muted">
                      <span className="font-semibold text-red">{p.details.price.amount}</span> {p.details.price.unit}{" "}
                      {p.details.price.tax}
                      {p.weight && <span className="font-semibold text-ink"> · {p.weight}</span>}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-ink/30 transition-colors group-hover:text-red" />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
