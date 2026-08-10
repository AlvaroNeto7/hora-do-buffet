
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Gastronomy from "./sections/Gastronomy";
import Testimonials from "./sections/Testimonials";
import CTA from "./sections/CTA";
import Footer from "./sections/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>

        <Hero />

        <About />

        <Services />

        <Gastronomy />

        <Testimonials />
        
        <CTA />
        
      </main>

      <Footer />
    </>
  );
}

export default App;