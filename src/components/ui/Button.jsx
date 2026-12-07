const base =
  "group inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2";

const variants = {
  primary: "bg-royal text-white shadow-lg shadow-royal/25 hover:bg-corporate hover:-translate-y-0.5",
  dark: "bg-navy text-white hover:bg-corporate hover:-translate-y-0.5",
  outline: "border border-corporate/30 text-corporate hover:border-royal hover:bg-sky",
  outlineLight: "border border-white/30 text-white hover:bg-white hover:text-navy",
  white: "bg-white text-navy hover:bg-sky hover:-translate-y-0.5",
  link: "text-royal hover:text-corporate px-0 py-0",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-[15px]",
  lg: "px-7 py-3.5 text-base",
};

/** Renders an <a> by default (pass `href`), or a <button> when `as="button"`. */
export default function Button({
  as = "a",
  variant = "primary",
  size = "md",
  icon: Icon,
  className = "",
  children,
  ...rest
}) {
  const Tag = as;
  const sizeClass = variant === "link" ? "text-[15px]" : sizes[size];
  return (
    <Tag className={`${base} ${variants[variant]} ${sizeClass} ${className}`} {...rest}>
      {children}
      {Icon && <Icon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </Tag>
  );
}
