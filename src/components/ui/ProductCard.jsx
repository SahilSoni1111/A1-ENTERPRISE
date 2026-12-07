import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import { ui } from "../../data/siteContent";

/** Reusable product card. Pass a product object from siteContent.js. */
export default function ProductCard({ product }) {
  const { title, category, description, image, href, details } = product;
  const price = details?.price;

  return (
    <a
      href={href}
      className="group flex h-full flex-col border border-line bg-white transition-colors duration-200 hover:border-ink"
    >
      <ImagePlaceholder src={image} alt={title} label="Product Image" className="aspect-[4/3]" />
      <div className="flex flex-1 flex-col border-t border-line p-6">
        <p className="text-sm font-medium text-blue">{category}</p>
        <h3 className="mt-1 text-2xl text-ink">{title}</h3>
        <p className="mt-2 flex-1 leading-relaxed text-muted">{description}</p>
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-4">
          {price ? (
            <p className="leading-tight">
              <span className="font-display text-3xl text-red">{price.amount}</span>{" "}
              <span className="text-sm text-muted">
                {price.unit} {price.tax}
              </span>
            </p>
          ) : (
            <span />
          )}
          <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-red">
            {ui.viewDetails}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </a>
  );
}
