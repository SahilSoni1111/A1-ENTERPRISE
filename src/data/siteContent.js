/* =====================================================================
   SITE CONTENT — A1 ENTERPRISE
   ---------------------------------------------------------------------
   All text, links and images used on the homepage live in this file.
   Edit values here; you should rarely need to touch the components.

   IMAGES: put files in /public/images and set e.g.
       image: "/images/hero.jpg"
   Leave image as "" to show the styled placeholder box.

   ICONS: any icon from https://lucide.dev/icons can be imported below
   and assigned to an `icon` field.
===================================================================== */

import {
  Box,
  Shapes,
  Settings2,
  ShieldCheck,
  Truck,
  Headset,
  Gauge,
  FlaskConical,
  ClipboardCheck,
  Microscope,
  FileCheck2,
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

/* ---------- Company / branding ---------- */
export const company = {
  name: "A1 ENTERPRISE",
  // Round logo with transparent corners (public/images/logo.png).
  logo: "/images/logo.png",
  // Optional: a light/white version of the logo for dark backgrounds.
  logoOnDark: "",
  // Text shown next to the logo in the header/footer.
  wordmark: "A1 Enterprise",
  wordmarkSub: "Manufacturer",
  shortDescription: "Short company description placeholder. Replace with one or two lines about your business.",
};

/* ---------- Navigation ---------- */
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Applications", href: "#applications" },
  { label: "Manufacturing", href: "#manufacturing" },
  { label: "Quality", href: "#quality" },
  { label: "Gallery", href: "#gallery" },
];

export const headerCta = { label: "Contact Us", href: "#contact" };

/* ---------- Hero ---------- */
export const hero = {
  eyebrow: "Tagline placeholder",
  title: "Main Heading Placeholder For Your Business",
  description:
    "Short description placeholder. Replace this with one or two sentences that explain what your company does.",
  primaryCta: { label: "Explore Products", href: "#products" },
  secondaryCta: { label: "Get In Touch", href: "#contact" },
  image: "",
  imageHint: "Recommended 1600 × 1200",
  highlights: ["Highlight point one", "Highlight point two", "Highlight point three"],
  floatingCard: { title: "Card title", text: "Short supporting text" },
};

/* ---------- About ---------- */
export const about = {
  eyebrow: "About Us",
  title: "About Section Heading Placeholder",
  paragraphs: [
    "Paragraph placeholder. Introduce your company here in a few short sentences.",
    "Second paragraph placeholder. Add more detail about what you do and who you serve.",
  ],
  points: ["Key point placeholder", "Key point placeholder", "Key point placeholder", "Key point placeholder"],
  cta: { label: "Read More", href: "#" },
  image: "",
  secondaryImage: "",
  badge: { title: "Badge title", text: "Badge text" },
};

/* ---------- Products ---------- */
export const productsSection = {
  eyebrow: "Our Products",
  title: "Products Section Heading",
  description: "Short introduction placeholder for your product range.",
  cta: { label: "View All Products", href: "#" },
};

/*
  Products with a `slug` and `details` get their own page at #/products/<slug>.
  Products without them link to `href` instead.
*/
const pondLiner = {
  id: 1,
  slug: "pond-liner",
  title: "RPE Pond Liner",
  category: "Geomembrane",
  description: "500 micron, Type 2, IS 15351, UV-stabilised pond lining. Supplied with test certificate and installation.",
  image: "/images/products/pond-liner-filled.jpg",
  details: {
    summary:
      "Reinforced polyethylene (RPE) pond liner for farm ponds, fish ponds and water storage. UV-stabilised and certified to IS 15351, supplied with a test certificate and installed by our team at reasonable rates.",
    price: {
      amount: "₹145",
      unit: "per sq. metre",
      note: "500 micron · Type 2 · IS 15351",
    },
    specs: [
      { label: "Material", value: "RPE (Reinforced Polyethylene)" },
      { label: "Thickness", value: "500 micron" },
      { label: "Standard", value: "IS 15351, Type 2" },
      { label: "UV protection", value: "UV-stabilised" },
      { label: "Warranty", value: "5 years" },
      { label: "Test certificate", value: "Provided with every supply" },
      { label: "Installation", value: "Available on site" },
    ],
    applications: ["Agriculture and farm ponds", "Fisheries", "Water storage", "Covering materials"],
    alsoAvailable: "RPE tarpaulins for agriculture and for covering materials are also available.",
    gallery: [
      { src: "/images/products/pond-liner-filled.jpg", alt: "Filled farm pond lined with RPE pond liner" },
      { src: "/images/products/pond-liner-side.jpg", alt: "Lined pond with soil-anchored edges" },
      { src: "/images/products/pond-liner-installation.jpg", alt: "Large pond liner during installation" },
      { src: "/images/products/pond-liner-water.jpg", alt: "Lined pond storing clear water" },
      { src: "/images/products/pond-liner-slope.jpg", alt: "Pond liner on a sloped embankment" },
      { src: "/images/products/pond-liner-ducks.jpg", alt: "Lined farm pond in use with ducks" },
      { src: "/images/products/pond-liner-new-site.jpg", alt: "Newly installed pond liner on a farm" },
      { src: "/images/products/pond-liner-filling.jpg", alt: "Large lined pond being filled with water" },
      { src: "/images/products/pond-liner-sunset.jpg", alt: "Filled pond with liner on the embankments" },
      { src: "/images/products/pond-liner-empty.jpg", alt: "Pond liner laid out before filling" },
    ],
  },
};

export const products = [
  pondLiner,
  ...Array.from({ length: 5 }, (_, i) => ({
    id: i + 2,
    title: `Product Name ${String(i + 2).padStart(2, "0")}`,
    category: "Category",
    description: "Short product description placeholder.",
    image: "",
    href: "#",
  })),
].map((p) => (p.slug ? { ...p, href: `#/products/${p.slug}` } : p));

/* ---------- Applications ---------- */
export const applicationsSection = {
  eyebrow: "Applications",
  title: "Applications Section Heading",
  description: "Short introduction placeholder for the industries or uses you serve.",
};

export const applications = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  title: `Application ${String(i + 1).padStart(2, "0")}`,
  text: "Short caption placeholder",
  image: "",
}));

/* ---------- Why Choose Us ---------- */
export const whyChooseUsSection = {
  eyebrow: "Why Choose Us",
  title: "Why Choose Us Heading",
  description: "Short introduction placeholder for your key strengths.",
};

// Swap each icon for one that fits your real feature.
export const features = [
  { icon: Box, title: "Feature Title 01", text: "Short feature description placeholder." },
  { icon: Shapes, title: "Feature Title 02", text: "Short feature description placeholder." },
  { icon: Settings2, title: "Feature Title 03", text: "Short feature description placeholder." },
  { icon: ShieldCheck, title: "Feature Title 04", text: "Short feature description placeholder." },
  { icon: Truck, title: "Feature Title 05", text: "Short feature description placeholder." },
  { icon: Headset, title: "Feature Title 06", text: "Short feature description placeholder." },
];

/* ---------- Manufacturing ---------- */
export const manufacturing = {
  eyebrow: "Manufacturing",
  title: "Manufacturing Section Heading",
  description:
    "Description placeholder. Explain your manufacturing setup, process and capabilities here.",
  capabilities: [
    { title: "Capability 01", text: "Short description placeholder." },
    { title: "Capability 02", text: "Short description placeholder." },
    { title: "Capability 03", text: "Short description placeholder." },
    { title: "Capability 04", text: "Short description placeholder." },
  ],
  cta: { label: "Learn More", href: "#" },
  mainImage: "",
  sideImages: ["", ""],
};

/* ---------- Quality Assurance ---------- */
export const quality = {
  eyebrow: "Quality Assurance",
  title: "Quality Assurance Heading",
  description: "Short introduction placeholder for your quality and testing process.",
  // Testing / inspection steps
  steps: [
    { icon: ClipboardCheck, title: "Process Step 01", text: "Short step description placeholder." },
    { icon: FlaskConical, title: "Process Step 02", text: "Short step description placeholder." },
    { icon: Microscope, title: "Process Step 03", text: "Short step description placeholder." },
    { icon: Gauge, title: "Process Step 04", text: "Short step description placeholder." },
  ],
  certificationsTitle: "Certifications",
  certificationsDescription: "Add your certificates and approvals here.",
  certIcon: FileCheck2,
  // Add your real certificates: { name: "...", image: "/images/cert-1.png" }
  certifications: [
    { name: "Certificate Name", image: "" },
    { name: "Certificate Name", image: "" },
    { name: "Certificate Name", image: "" },
    { name: "Certificate Name", image: "" },
  ],
  labImage: "",
};

/* ---------- Project Gallery ---------- */
export const gallerySection = {
  eyebrow: "Project Gallery",
  title: "Gallery Section Heading",
  description: "Short introduction placeholder for your projects and work.",
};

export const gallery = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  title: `Project Title ${String(i + 1).padStart(2, "0")}`,
  image: "",
}));

/* ---------- Contact ---------- */
/* Phone numbers take calls and WhatsApp. `number` is in international format. */
export const phones = [
  { display: "+91 79722 68196", number: "+917972268196" },
  { display: "+91 79723 45360", number: "+917972345360" },
];

export const emails = ["a1enterprisenagpur@gmail.com", "nitinsoni@a1enterprise.org"];

export const whatsappLink = (number, text = "") =>
  `https://wa.me/${number.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const contact = {
  eyebrow: "Contact Us",
  title: "Contact Section Heading",
  description: "Short introduction placeholder inviting visitors to send an inquiry.",
  // Each row lists one or more entries: { text, href }.
  // Phone numbers are built from `phones` and emails from `emails` below.
  details: [
    { icon: MapPin, label: "Address", entries: [{ text: "Your address here" }] },
    {
      icon: Phone,
      label: "Call / WhatsApp",
      entries: phones.map((p) => ({ text: p.display, href: `tel:${p.number}`, whatsapp: whatsappLink(p.number) })),
    },
    { icon: Mail, label: "Email", entries: emails.map((e) => ({ text: e, href: `mailto:${e}` })) },
    { icon: Clock, label: "Working Hours", entries: [{ text: "Your working hours" }] },
  ],
  // Options for the "Product of interest" dropdown.
  productOptions: products.map((p) => p.title),
  submitLabel: "Send Inquiry",
  // Shown after submit until you connect the form to a backend/email service.
  successMessage: "Thank you. This form is not connected yet. Connect it to your email service or backend.",
  mapImage: "",
};

/* ---------- Footer ---------- */
export const footer = {
  quickLinksTitle: "Quick Links",
  productLinksTitle: "Products",
  contactTitle: "Contact",
  bottomLinks: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Use", href: "#" },
  ],
};
