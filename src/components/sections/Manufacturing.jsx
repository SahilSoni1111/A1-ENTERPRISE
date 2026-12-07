import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { manufacturing } from "../../data/siteContent";

export default function Manufacturing() {
  return (
    <section id="manufacturing" className="relative overflow-hidden bg-navy py-20 sm:py-24 lg:py-32">
      <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_bottom_right,black_20%,transparent_70%)]" />
      <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-royal/20 blur-[120px]" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Text */}
        <div className="order-2 lg:order-1">
          <SectionHeading
            eyebrow={manufacturing.eyebrow}
            title={manufacturing.title}
            description={manufacturing.description}
            align="left"
            tone="dark"
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {manufacturing.capabilities.map((item, i) => (
              <Reveal
                key={i}
                delay={i * 80}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-300 hover:border-royal/60 hover:bg-white/[0.07]"
              >
                <span className="font-display text-sm font-bold text-royal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{item.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-10">
            <Button href={manufacturing.cta.href} variant="white" size="lg" icon={ArrowRight}>
              {manufacturing.cta.label}
            </Button>
          </Reveal>
        </div>

        {/* Images */}
        <Reveal className="order-1 grid grid-cols-2 gap-4 lg:order-2">
          <ImagePlaceholder
            src={manufacturing.mainImage}
            label="Facility Image"
            hint="Recommended 1600 × 1000"
            variant="dark"
            className="col-span-2 aspect-[16/10] rounded-2xl ring-1 ring-white/10"
          />
          {manufacturing.sideImages.map((src, i) => (
            <ImagePlaceholder
              key={i}
              src={src}
              label={`Image ${i + 1}`}
              variant="dark"
              className="aspect-[4/3] rounded-2xl ring-1 ring-white/10"
            />
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
