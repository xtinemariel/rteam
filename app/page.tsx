import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import Solutions from "./components/Solutions";
import Industries from "./components/Industries";
import Clients from "./components/Clients";
import Metrics from "./components/Metrics";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <Solutions />
        <Industries />
        <Clients />
        <Metrics />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
