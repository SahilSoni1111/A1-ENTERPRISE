import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ProductCard from "../ui/ProductCard";
import { products, productsSection } from "../../data/siteContent";

export default function Products() {
  return (
    <section id="products" className="relative bg-mist py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={productsSection.eyebrow}
            title={productsSection.title}
            description={productsSection.description}
            align="left"
          />
          <Reveal className="shrink-0">
            <Button href={productsSection.cta.href} variant="outline" icon={ArrowRight}>
              {productsSection.cta.label}
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={(i % 3) * 100} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
