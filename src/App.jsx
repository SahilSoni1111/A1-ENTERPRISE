import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Products from "./components/sections/Products";
import Applications from "./components/sections/Applications";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Manufacturing from "./components/sections/Manufacturing";
import QualityAssurance from "./components/sections/QualityAssurance";
import Gallery from "./components/sections/Gallery";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import BackToTop from "./components/ui/BackToTop";

/* Reorder, remove or duplicate sections here. */
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Applications />
        <WhyChooseUs />
        <Manufacturing />
        <QualityAssurance />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
