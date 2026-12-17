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
  BadgeCheck,
  FileCheck2,
  Wrench,
  IndianRupee,
  Truck,
  MessageCircle,
  Ruler,
  PackageCheck,
  ClipboardCheck,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { applyTranslations } from "../i18n";

/* ---------- Company / branding ---------- */
export const company = {
  name: "A1 ENTERPRISE",
  // Round logo with transparent corners (public/images/logo.png).
  logo: "/images/logo.png",
  // Optional: a light/white version of the logo for dark backgrounds.
  logoOnDark: "",
  // Text shown next to the logo in the header/footer.
  wordmark: "A1 Enterprise",
  wordmarkSub: "Nagpur · India",
  shortDescription:
    "Pond liners, industrial tarpaulins and poultry curtains for farms, fisheries and poultry sheds. Based in Nagpur, delivering across India.",
};

/* ---------- Navigation ---------- */
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Uses", href: "#applications" },
  { label: "Supply", href: "#supply" },
  { label: "Quality", href: "#quality" },
  { label: "Gallery", href: "#gallery" },
];

export const headerCta = { label: "Contact Us", href: "#contact" };

/* ---------- Countryside photos ----------
   Free photos from Unsplash (unsplash.com/license: free for commercial use,
   credit not required but given here as a courtesy). They set the mood;
   product photos stay the main pictures. */
const unsplash = (name, photoId) => ({ name, url: `https://unsplash.com/photos/${photoId}` });

export const countryside = {
  hero: {
    src: "/images/countryside/paddy-fields-bihar.jpg",
    credit: unsplash("Manish Patel", "tWVhvQEwZvg"),
    place: "Paddy fields, Kutlupur, Bihar",
  },
  afterAbout: {
    src: "/images/countryside/tractor-bullocks-paddy.jpg",
    alt: "Farmers working a paddy field with a tractor and a pair of bullocks",
    credit: unsplash("Rajesh Ram", "HOOKgN_zIY8"),
    localLine: "धरती की सेवा, हर मौसम में",
    line: "Serving the land, in every season.",
  },
  beforeContact: {
    src: "/images/countryside/paddy-planting-odisha.jpg",
    alt: "Women planting paddy seedlings in a flooded field below green hills, Odisha",
    credit: unsplash("Jagamohan Senapati", "GX94kzfVaYY"),
    localLine: "देश के हर गाँव तक",
    line: "Delivering to every village in the country.",
  },
  contactPanel: {
    src: "/images/countryside/tractor-paddy.jpg",
    alt: "Tractor preparing a wet paddy field",
    credit: unsplash("aboodi vesakaran", "VNRqsX4DH2U"),
  },
};

/* ---------- Hero ---------- */
export const hero = {
  eyebrow: "Nagpur · Delivering across India",
  // Short Hindi line shown above the heading ("From the warehouse to the farm").
  localLine: "गोदाम से खेत तक",
  title: "Save every drop of water. Protect every harvest.",
  description:
    "We supply pond liners, industrial tarpaulins and poultry curtains to farms, fisheries and poultry sheds across India. Every order includes a test certificate, and our own team installs pond liners on site.",
  primaryCta: { label: "See products & prices", href: "#products" },
  secondaryCta: { label: "WhatsApp us" }, // link is built from the first phone number
  // Hero slideshow: changes every 5 seconds. Each slide links to its product page.
  slides: [
    {
      image: "/images/products/pond-liner-water.jpg",
      alt: "Farm pond lined with an A1 pond liner, with cattle grazing beyond the fence",
      title: "Farm pond with our pond liner",
      text: "IS 15351 · 5-year warranty",
      slug: "pond-liner",
    },
    {
      image: "/images/products/tarpaulin-orange-bales.jpg",
      alt: "Stacks of UV-treated tarpaulin bales",
      title: "Industrial tarpaulins in all sizes",
      text: "Covers for crops, trucks and warehouses",
      slug: "tarpaulin",
    },
    {
      image: "/images/products/poultry-curtain-ceiling.jpg",
      alt: "Poultry shed fitted with curtain ceiling and side walls",
      title: "Poultry curtains, 120 GSM",
      text: "Side curtains and false ceilings",
      slug: "poultry-curtain",
    },
  ],
};

/* ---------- About ---------- */
export const about = {
  eyebrow: "About Us",
  title: "Quality products for farmers, at fair prices.",
  paragraphs: [
    "A1 Enterprise supplies three essential products for farms. Our pond liners store water for the dry months, our industrial tarpaulins keep grain and goods dry, and our poultry curtains protect sheds from rain, wind and sun.",
    "We are based in Nagpur and deliver across India. Our prices are clear, and every order comes with a test certificate. For pond liners, our own team measures your site and installs the liner.",
  ],
  points: ["IS 15351 certified pond liners", "Test certificate with every order", "On-site pond liner installation", "Delivery across India"],
  cta: { label: "See our products", href: "#products" },
  image: "/images/products/pond-liner-sunset.jpg",
  imageAlt: "Full farm pond lined with our pond liner, at sunset",
  secondaryImage: "/images/products/tarpaulin-warehouse.jpg",
  secondaryImageAlt: "Tarpaulin bales in the A1 Enterprise warehouse",
  badge: { title: "5-year warranty", text: "on pond liners" },
};

/* ---------- Products ---------- */
export const productsSection = {
  eyebrow: "Our Products",
  title: "Liners, covers and curtains for every season",
  description: "Prices are shown per unit, plus GST. Every order comes with a test certificate.",
  cta: { label: "Ask for today's prices", href: "#contact" },
  // Shown under the product cards.
  alsoAvailable: "Also available: truck tarpaulins in all sizes, green net, and LD, HDPE and PP bags and sheets.",
};

/*
  Products with a `slug` and `details` get their own page at #/products/<slug>.
  Products without them link to `href` instead.
*/
const pondLiner = {
  id: 1,
  slug: "pond-liner",
  title: "Pond Liner",
  category: "Geomembrane",
  description:
    "500 micron, Type 2, IS 15351 pond liner. UV-stabilised, 5-year warranty, supplied with test certificate and installation.",
  image: "/images/products/pond-liner-filled.jpg",
  details: {
    // Full name, used only on the product's own page.
    title: "RPE Pond Liner",
    summary:
      "Heavy-duty RPE pond liner that keeps farm ponds, fish ponds and water tanks watertight. Certified to IS 15351 Type 2, UV-stabilised, and installed on site by our own team.",
    price: {
      amount: "₹145",
      unit: "per sq. metre",
      tax: "+ GST",
      note: "500 micron · Type 2 · IS 15351",
    },
    highlight: "5-year warranty · Test certificate · Installation available",
    overview: [
      "An unlined pond loses much of its water to seepage. A pond lined with our reinforced polyethylene (RPE) liner holds rainwater and borewell water through the dry months, so it is there when your crops or fish need it.",
      "The liner is made from woven polyethylene fabric with a laminated coating. That makes it strong against stones and roots, and flexible enough to follow sloped embankments without cracking. It is UV-stabilised for years of direct sun and carries a 5-year warranty.",
      "Every supply comes with a test certificate. Our team measures the site, lays the liner and anchors the edges, so the pond is ready to fill. We deliver anywhere in India.",
    ],
    specs: [
      { label: "Material", value: "RPE (Reinforced Polyethylene)" },
      { label: "Thickness", value: "500 micron" },
      { label: "Standard", value: "IS 15351, Type 2" },
      { label: "UV protection", value: "UV-stabilised" },
      { label: "Warranty", value: "5 years" },
      { label: "Test certificate", value: "Provided with every supply" },
      { label: "Installation", value: "Available on site" },
      { label: "Delivery", value: "Anywhere in India" },
    ],
    applications: ["Agriculture and farm ponds", "Fisheries", "Water storage", "Covering materials"],
    alsoAvailable: "Tarpaulins for agriculture and for covering materials are also available.",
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

const tarpaulin = {
  id: 2,
  slug: "tarpaulin",
  title: "Industrial Tarpaulin",
  category: "Covers",
  description:
    "UV-treated industrial PE tarpaulins and truck tarpaulins in all sizes, for farms, transport and storage. Supplied with test certificate.",
  image: "/images/products/tarpaulin-blue-bales.jpg",
  details: {
    summary:
      "Waterproof, UV-treated industrial PE tarpaulins for covering crops, stored goods, trucks and materials. Available in all sizes, including truck tarpaulins, supplied with a test certificate and delivered anywhere in India.",
    price: {
      amount: "₹190",
      unit: "per kg",
      tax: "+ GST",
      note: "UV-treated industrial PE tarpaulin · All sizes",
    },
    highlight: "UV treated · Test certificate · All sizes · Delivery across India",
    overview: [
      "Rain, dust and sun spoil grain, fodder and stored material quickly. Our tarpaulins keep them dry and covered, in the field, in the warehouse and on the road.",
      "They are made from woven polyethylene laminated for water resistance, and UV-treated so they last through long outdoor use.",
      "We stock standard sheet sizes and truck tarpaulins in every common size, in silver, orange and blue. Tarpaulins are priced by weight, packed in bales, supplied with a test certificate and dispatched anywhere in India.",
    ],
    specs: [
      { label: "Material", value: "PE (polyethylene) tarpaulin" },
      { label: "Treatment", value: "UV-treated" },
      { label: "Sizes", value: "All sizes, including truck tarpaulins" },
      { label: "Colours", value: "Silver, orange, blue" },
      { label: "Pricing", value: "By weight, ₹190 per kg + GST" },
      { label: "Packing", value: "Bales" },
      { label: "Test certificate", value: "Provided with every supply" },
      { label: "Delivery", value: "Anywhere in India" },
    ],
    applications: [
      "Agriculture and crop covering",
      "Truck and transport covering",
      "Covering stored goods and materials",
      "Warehouse storage",
    ],
    alsoAvailable:
      "Also available: green net, LD, HDPE and PP bags and sheets, and poultry curtains. Ask us for current prices.",
    gallery: [
      { src: "/images/products/tarpaulin-blue-bales.jpg", alt: "Blue tarpaulin bales ready for dispatch" },
      { src: "/images/products/tarpaulin-warehouse.jpg", alt: "Orange tarpaulin bales in our warehouse" },
      { src: "/images/products/tarpaulin-orange-bales.jpg", alt: "UV-treated orange tarpaulin bales" },
      { src: "/images/products/tarpaulin-silver-bales.jpg", alt: "Silver PE tarpaulin sheets, 50 x 50 size" },
      { src: "/images/products/tarpaulin-silver-stock.jpg", alt: "Silver tarpaulin stock in the packing area" },
    ],
  },
};

const poultryCurtain = {
  id: 3,
  slug: "poultry-curtain",
  title: "Poultry Curtain",
  weight: "120 GSM", // shown next to the price on the home page
  category: "Poultry",
  description: "120 GSM curtains for poultry shed sides and ceilings. Supplied with test certificate.",
  image: "/images/products/poultry-curtain-shed.jpg",
  details: {
    summary:
      "120 GSM poultry curtains for the open sides and ceilings of poultry sheds. They keep out rain, wind and harsh sun, and help hold a steady temperature for the birds. Supplied with a test certificate.",
    price: {
      amount: "₹8",
      unit: "per sq. metre",
      tax: "+ GST",
      note: "120 GSM poultry curtain",
    },
    highlight: "120 GSM · Test certificate · Delivery across India",
    overview: [
      "Birds grow best when the shed stays dry and the temperature stays steady. Poultry curtains close off the open sides of the shed against rain, cold wind and direct sun, and can be lowered or raised through the day to let in fresh air when it is needed.",
      "Fitted inside under the roof, the same material works as a false ceiling that cuts the heat coming down from tin and cement sheets in summer.",
      "Our curtains are 120 GSM, priced by area, and supplied with a test certificate. We deliver anywhere in India.",
    ],
    specs: [
      { label: "Weight", value: "120 GSM" },
      { label: "Use", value: "Side curtains and false ceilings" },
      { label: "Pricing", value: "₹8 per sq. metre + GST" },
      { label: "Test certificate", value: "Provided with every supply" },
      { label: "Delivery", value: "Anywhere in India" },
    ],
    applications: [
      "Side curtains for poultry sheds",
      "False ceiling under shed roofs",
      "Protection from rain, wind and sun",
      "Broiler and layer farms",
    ],
    alsoAvailable: "Tarpaulins and green net for farms are also available.",
    gallery: [
      { src: "/images/products/poultry-curtain-shed.jpg", alt: "Poultry shed with curtain sides and ceiling" },
      { src: "/images/products/poultry-curtain-ceiling.jpg", alt: "Curtain fitted as a false ceiling and side walls" },
      { src: "/images/products/poultry-curtain-side.jpg", alt: "Side curtain on a poultry shed" },
      { src: "/images/products/poultry-curtain-outside.jpg", alt: "Silver curtain along the outside of a shed" },
    ],
  },
};

export const products = [
  pondLiner,
  tarpaulin,
  poultryCurtain,
].map((p) => (p.slug ? { ...p, href: `#/products/${p.slug}` } : p));

/* ---------- Applications ---------- */
export const applicationsSection = {
  eyebrow: "Where they are used",
  title: "From the farm pond to the poultry shed",
  description: "Our products store water and protect crops, goods and poultry from the weather.",
};

export const applications = [
  { id: 1, title: "Farm ponds", text: "Store rainwater and borewell water through the dry months", image: "/images/products/pond-liner-filled.jpg" },
  { id: 2, title: "Fisheries", text: "Clean, seepage-free ponds for fish farming", image: "/images/products/pond-liner-ducks.jpg" },
  { id: 3, title: "Water storage", text: "Large lined tanks for irrigation and supply", image: "/images/products/pond-liner-filling.jpg" },
  { id: 4, title: "Crop and grain covering", text: "Keep harvest and fodder dry in the field", image: "/images/products/tarpaulin-orange-bales.jpg" },
  { id: 5, title: "Trucks and warehouses", text: "Truck tarpaulins and covers for stored goods", image: "/images/products/tarpaulin-blue-bales.jpg" },
  { id: 6, title: "Poultry sheds", text: "Side curtains and false ceilings for steady temperatures", image: "/images/products/poultry-curtain-shed.jpg" },
];

/* ---------- Why Choose Us ---------- */
export const whyChooseUsSection = {
  eyebrow: "Why A1 Enterprise",
  title: "What every customer gets",
  description: "Whether you need one pond liner or a truckload of tarpaulins, you get the same quality and service.",
};

export const features = [
  { icon: BadgeCheck, title: "Certified material", text: "Our pond liners are made to IS 15351, Type 2, and UV-stabilised for long outdoor use." },
  { icon: FileCheck2, title: "Test certificate", text: "Every order comes with a test certificate, so you know exactly what you are buying." },
  { icon: Wrench, title: "Installed by our team", text: "For pond liners, we measure the site, lay the liner and anchor the edges." },
  { icon: IndianRupee, title: "Clear prices", text: "Prices are listed per square metre or per kg, plus GST. No hidden charges." },
  { icon: Truck, title: "Delivery across India", text: "We dispatch from Nagpur to farms, villages and towns anywhere in the country." },
  { icon: MessageCircle, title: "Quick quotes on WhatsApp", text: "Send us the size and quantity you need, and we will reply with a quote." },
];

/* ---------- Supply (stock and dispatch) ---------- */
export const supply = {
  eyebrow: "Stock & Supply",
  title: "Ready stock, packed and dispatched from Nagpur",
  description:
    "Tarpaulins and curtains are kept in stock and packed in bales for safe transport. Pond liners are supplied to your measurements and installed on site.",
  capabilities: [
    { title: "Ready stock", text: "Tarpaulins in all common sizes, in silver, orange and blue." },
    { title: "Truck tarpaulins", text: "Available in every common truck size." },
    { title: "Packed in bales", text: "Strapped and labelled for safe transport." },
    { title: "Dispatch across India", text: "Delivery to your farm, village or town." },
  ],
  cta: { label: "Ask about stock", href: "#contact" },
  mainImage: "/images/products/tarpaulin-silver-stock.jpg",
  mainImageAlt: "Silver tarpaulin bales stacked in the packing area",
  sideImages: [
    { src: "/images/products/tarpaulin-silver-bales.jpg", alt: "Labelled silver PE tarpaulin bales" },
    { src: "/images/products/tarpaulin-blue-bales.jpg", alt: "Blue tarpaulin bales ready for dispatch" },
  ],
};

/* ---------- Quality Assurance ---------- */
export const quality = {
  eyebrow: "Quality",
  title: "Tested before dispatch. Installed correctly on site.",
  description: "How we handle a pond liner order, from site measurement to a pond that is ready to fill.",
  steps: [
    { icon: Ruler, title: "Site measurement", text: "Our team measures the pond so the liner fits the length, width and slopes." },
    { icon: PackageCheck, title: "Certified material", text: "500 micron, Type 2 liner made to IS 15351 and UV-stabilised." },
    { icon: FileCheck2, title: "Test certificate", text: "Supplied with the material, so you have written proof of quality." },
    { icon: ClipboardCheck, title: "Installation", text: "We lay the liner and anchor the edges, ready for filling." },
  ],
  certificationsTitle: "What comes with your order",
  certIcon: FileCheck2,
  certifications: [
    { name: "Test certificate", text: "With every order of pond liners, tarpaulins and poultry curtains" },
    { name: "IS 15351, Type 2", text: "Pond liner, 500 micron" },
    { name: "5-year warranty", text: "On pond liners" },
    { name: "UV treatment", text: "On pond liners and tarpaulins, for long outdoor use" },
  ],
  labImage: "/images/products/pond-liner-slope.jpg",
  labImageAlt: "Pond liner on a long sloped embankment",
};

/* ---------- Project Gallery ---------- */
export const gallerySection = {
  eyebrow: "Our Work",
  title: "Ponds, sheds and stock from our customers' farms",
  description: "Click any photo to see it larger.",
};

export const gallery = [
  { id: 1, title: "Pond liner laid out before filling", image: "/images/products/pond-liner-empty.jpg" },
  { id: 2, title: "Newly installed farm pond", image: "/images/products/pond-liner-new-site.jpg" },
  { id: 3, title: "Poultry shed with curtain ceiling", image: "/images/products/poultry-curtain-ceiling.jpg" },
  { id: 4, title: "Lined pond with soil-anchored edges", image: "/images/products/pond-liner-side.jpg" },
  { id: 5, title: "Large pond during installation", image: "/images/products/pond-liner-installation.jpg" },
  { id: 6, title: "Side curtain on a poultry shed", image: "/images/products/poultry-curtain-side.jpg" },
  { id: 7, title: "Silver curtain along a shed", image: "/images/products/poultry-curtain-outside.jpg" },
  { id: 8, title: "Orange tarpaulin bales in stock", image: "/images/products/tarpaulin-warehouse.jpg" },
];

/* ---------- Contact ---------- */
/* Phone numbers take calls and WhatsApp. `number` is in international format. */
export const phones = [
  { display: "+91 79723 45360", number: "+917972345360" },
  { display: "+91 93709 61697", number: "+919370961697" },
];

export const emails = ["a1enterprisenagpur@gmail.com", "sales@a1enterprise.org"];

export const whatsappLink = (number, text = "") =>
  `https://wa.me/${number.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/* Opens the visitor's own email app with the message written. Goes to every address in `emails`. */
export const mailLink = (subject, body = "") =>
  `mailto:${emails.join(",")}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}` : ""
  }`;

export const contact = {
  eyebrow: "Contact Us",
  title: "Call, WhatsApp or email us",
  description: "Tell us what you need, the size and the quantity. We will reply with prices and delivery details.",
  // Each row lists one or more entries: { text, href }.
  // Phone numbers are built from `phones` and emails from `emails` below.
  details: [
    { icon: MapPin, label: "Based in", entries: [{ text: "Nagpur, Maharashtra" }] },
    {
      icon: Phone,
      label: "Call / WhatsApp",
      entries: phones.map((p) => ({ text: p.display, href: `tel:${p.number}`, whatsapp: whatsappLink(p.number) })),
    },
    { icon: Mail, label: "Email", entries: emails.map((e) => ({ text: e, href: `mailto:${e}` })) },
  ],
  // Options for the "Product of interest" dropdown.
  productOptions: products.map((p) => p.title),
  // The form opens WhatsApp or the visitor's email app with the enquiry filled in (no server needed).
  submitLabel: "Send on WhatsApp",
  successMessage: "WhatsApp has opened with your enquiry. Press send there and we will reply soon.",
  emailLabel: "Send by email",
  emailSuccessMessage: "Your email app should now open with your enquiry. Press send there. If nothing opens, please use WhatsApp or write to us at:",
  mapImage: "",
};

/* ---------- Footer ---------- */
export const footer = {
  quickLinksTitle: "Quick Links",
  productLinksTitle: "Products",
  contactTitle: "Contact",
  ctaTitle: "Need a pond liner, industrial tarpaulin or poultry curtain?",
  ctaLocal: "आज ही संपर्क करें", // "Get in touch today"
  ctaText: "Call or WhatsApp us for today's prices and delivery to your village.",
  bottomLinks: [],
};

/* ---------- Small interface words used across the site ---------- */
export const ui = {
  language: "Language",
  askForRates: "Ask for prices",
  viewDetails: "View details",
  home: "Home",
  products: "Products",
  allProducts: "All products",
  forDetails: "For details, call or WhatsApp",
  whatsappUs: "WhatsApp us",
  emailUs: "Email us",
  callNow: "Call now",
  callWhatsapp: "Call / WhatsApp",
  email: "Email",
  orSendForm: "Or send an enquiry form",
  aboutProduct: "About {title}",
  specifications: "Specifications",
  applications: "Applications",
  step: "Step",
  contactInfo: "Contact Information",
  contactInfoText: "For details, call or WhatsApp us, or send an email.",
  sendEnquiry: "Send an enquiry",
  sendEnquiryText: "Fill this in and choose WhatsApp or email. It opens with your message ready to send.",
  fieldName: "Full Name",
  fieldCompany: "Company",
  fieldPhone: "Phone / WhatsApp number",
  fieldEmail: "Email Address",
  fieldProduct: "Product of Interest",
  selectProduct: "Select a product",
  other: "Other",
  fieldMessage: "Message",
  placeholderName: "Your name",
  placeholderCompany: "Company name",
  placeholderPhone: "10-digit mobile number",
  placeholderMessage: "Size, quantity and where it should be delivered",
  required: "Fields marked * are required.",
  rights: "All rights reserved.",
  photoCredits: "Countryside photos from Unsplash.",
};

/* ---------- Language ----------
   Swap in the visitor's chosen language (see src/i18n). */
applyTranslations({
  company,
  navLinks,
  headerCta,
  countryside,
  hero,
  about,
  productsSection,
  products,
  applicationsSection,
  applications,
  whyChooseUsSection,
  features,
  supply,
  quality,
  gallerySection,
  gallery,
  contact,
  footer,
  ui,
});
contact.productOptions = products.map((p) => p.title);
