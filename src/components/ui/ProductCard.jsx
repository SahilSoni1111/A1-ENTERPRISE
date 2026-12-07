import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";

/** Reusable product card. Pass a product object from siteContent.js. */
export default function ProductCard({ product, index }) {
  const { title, category, description, image, href, details } = product;
  const price = details?.price;

  return (
    <a
      href={href}
      className="group flex h-full flex-col border border-line bg-white transition-colors duration-200 hover:border-ink"
    >
      <ImagePlaceholder src={image} alt={title} label="Product Image" className="aspect-[4/3]" />
      <div className="flex flex-1 flex-col border-t border-line p-6">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          <span>{category}</span>
          {index !== undefined && <span>{String(index + 1).padStart(2, "0")}</span>}
        </div>
        <h3 className="mt-3 text-xl font-bold text-ink">{title}</h3>
        <p className="mt-2 flex-1 leading-relaxed text-muted">{description}</p>
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-4">
          {price ? (
            <p className="leading-tight">
              <span className="font-display text-2xl font-extrabold text-ink">{price.amount}</span>{" "}
              <span className="text-sm text-muted">
                {price.unit} {price.tax}
              </span>
            </p>
          ) : (
            <span />
          )}
          <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-red">
            View details
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </a>
  );
}
