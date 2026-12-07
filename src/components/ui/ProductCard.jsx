import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";

/** Reusable product card. Pass a product object from siteContent.js. */
export default function ProductCard({ product }) {
  const { title, category, description, image, href } = product;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/5 bg-white shadow-[var(--shadow-card)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card-hover)]">
      <div className="relative overflow-hidden">
        <ImagePlaceholder
          src={image}
          alt={title}
          label="Product Image"
          className="aspect-[4/3] transition-transform duration-700 group-hover:scale-105"
        />
        {category && (
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-corporate shadow-sm">
            {category}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-bold text-navy transition-colors group-hover:text-royal">{title}</h3>
        <p className="mt-2 flex-1 leading-relaxed text-navy/60">{description}</p>
        <a
          href={href}
          className="mt-6 inline-flex items-center gap-2 self-start rounded-lg border border-corporate/20 px-4 py-2.5 text-sm font-semibold text-corporate transition-all duration-300 hover:border-royal hover:bg-royal hover:text-white"
        >
          View Details
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  );
}
