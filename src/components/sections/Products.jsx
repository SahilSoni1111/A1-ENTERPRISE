import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ProductCard from "../ui/ProductCard";
import { products, productsSection } from "../../data/siteContent";

export default function Products() {
  return (
    <section id="products" className="bg-skin-light py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="02"
            eyebrow={productsSection.eyebrow}
            title={productsSection.title}
            description={productsSection.description}
          />
          <Reveal className="shrink-0">
            <Button href={productsSection.cta.href} variant="outline" icon={ArrowRight}>
              {productsSection.cta.label}
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={(i % 3) * 60} className="h-full">
              <ProductCard product={product} index={i} />
            </Reveal>
          ))}
        </div>

        {productsSection.alsoAvailable && (
          <Reveal className="mt-8 flex flex-col gap-3 border-l-4 border-yellow bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-ink">{productsSection.alsoAvailable}</p>
            <a href="#contact" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-red hover:underline">
              Ask for rates
              <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
