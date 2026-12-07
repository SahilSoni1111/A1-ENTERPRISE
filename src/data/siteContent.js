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

export const products = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  title: `Product Name ${String(i + 1).padStart(2, "0")}`,
  category: "Category",
  description: "Short product description placeholder.",
  image: "",
  href: "#",
}));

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
export const contact = {
  eyebrow: "Contact Us",
  title: "Contact Section Heading",
  description: "Short introduction placeholder inviting visitors to send an inquiry.",
  // Replace each value with your real details.
  details: [
    { icon: MapPin, label: "Address", value: "Your address here", href: "" },
    { icon: Phone, label: "Phone", value: "Your phone number", href: "" },
    { icon: Mail, label: "Email", value: "Your email address", href: "" },
    { icon: Clock, label: "Working Hours", value: "Your working hours", href: "" },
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
