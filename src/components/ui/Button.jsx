const base =
  "inline-flex items-center justify-center gap-2 rounded-[3px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2";

const variants = {
  primary: "bg-red text-white hover:bg-red-dark",
  dark: "bg-ink text-white hover:bg-blue",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white",
  outlineLight: "border border-white/35 text-white hover:border-white hover:bg-white hover:text-ink",
  white: "bg-white text-ink hover:bg-yellow",
  link: "text-blue underline-offset-4 hover:underline px-0 py-0",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-3 text-[15px]",
  lg: "px-6 py-3.5 text-base",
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
      {Icon && <Icon className="h-4 w-4" strokeWidth={2} />}
    </Tag>
  );
}
