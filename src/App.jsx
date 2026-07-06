import Blog from "./components/Blog/Blog";
import Contact from "./components/Contact/Contact";
import FAQ from "./components/FAQ/FAQ";
import FeatureComparison from "./components/Features/FeatureComparison";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Pricing from "./components/Pricing/Pricing";
import ProductShowcase from "./components/ProductShowcase";
import Testimonials from "./components/Testimonials/Testimonials";

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <Hero />
      <ProductShowcase />
      <FeatureComparison />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;