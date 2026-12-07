import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import { supply } from "../../data/siteContent";

export default function Supply() {
  return (
    <section id="supply" className="bg-ink py-20 sm:py-24 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Text */}
        <div className="order-2 lg:order-1">
          <SectionHeading
            index="05"
            eyebrow={supply.eyebrow}
            title={supply.title}
            description={supply.description}
            tone="dark"
          />

          <dl className="mt-10 border-t border-white/15">
            {supply.capabilities.map((item, i) => (
              <Reveal key={i} delay={i * 60} className="grid grid-cols-[3rem_1fr] border-b border-white/15 py-5">
                <span className="font-mono text-xs leading-7 text-yellow">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <dt className="font-display text-lg font-bold text-white">{item.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-white/60">{item.text}</dd>
                </div>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={200} className="mt-10">
            <Button href={supply.cta.href} variant="white" size="lg" icon={ArrowRight}>
              {supply.cta.label}
            </Button>
          </Reveal>
        </div>

        {/* Images */}
        <Reveal className="order-1 grid grid-cols-2 gap-3 self-start lg:order-2">
          <ImagePlaceholder
            src={supply.mainImage}
            alt={supply.mainImageAlt}
            label="Stock Image"
            variant="dark"
            className="col-span-2 aspect-[16/10]"
          />
          {supply.sideImages.map((img, i) => (
            <ImagePlaceholder
              key={i}
              src={img.src}
              alt={img.alt}
              label={`Image ${i + 1}`}
              variant="dark"
              className="aspect-[4/3]"
            />
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
