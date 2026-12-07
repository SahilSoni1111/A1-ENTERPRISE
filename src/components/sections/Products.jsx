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
      </Container>
    </section>
  );
}
