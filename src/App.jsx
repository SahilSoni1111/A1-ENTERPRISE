import { useEffect, useState } from "react";
import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Products from "./components/sections/Products";
import Applications from "./components/sections/Applications";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Supply from "./components/sections/Supply";
import QualityAssurance from "./components/sections/QualityAssurance";
import Gallery from "./components/sections/Gallery";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import ProductDetail from "./components/sections/ProductDetail";
import BackToTop from "./components/ui/BackToTop";
import PhotoBand from "./components/ui/PhotoBand";
import { company, countryside, products } from "./data/siteContent";

/* Product pages live at #/products/<slug>; every other hash is a section on the home page. */
function useHash() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHash();
  const slug = hash.match(/^#\/products\/([\w-]+)/)?.[1];
  const product = slug ? products.find((p) => p.slug === slug && p.details) : null;

  useEffect(() => {
    if (product) {
      window.scrollTo(0, 0);
      document.title = `${product.title} | ${company.name}`;
      return;
    }
    document.title = company.name;
    // Coming back from a product page: the section only exists after this render.
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
  }, [hash, product]);

  return (
    <>
      <Header />
      <main>
        {product ? (
          <ProductDetail product={product} />
        ) : (
          /* Reorder, remove or duplicate sections here. */
          <>
            <Hero />
            <About />
            <PhotoBand photo={countryside.afterAbout} />
            <Products />
            <Applications />
            <WhyChooseUs />
            <Supply />
            <QualityAssurance />
            <Gallery />
            <PhotoBand photo={countryside.beforeContact} />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
