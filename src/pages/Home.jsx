import Navbar from "../components/Navbar.jsx";
import Hero from "../components/ui/Hero.jsx";
import Stats from "../components/ui/Stats.jsx";
import DoctorSection from "../components/ui/DoctorSection.jsx";
import WhyChooseUs from "../components/ui/WhyChooseUs.jsx";
import Service from "../components/ui/Service.jsx";
import Testimonials from "../components/ui/Testimonials.jsx";
import Footer from "../components/ui/Footer.jsx";
import CTA from "../components/ui/CTA.jsx";
import Gallery from "../pages/Gallery.jsx";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <DoctorSection />
      <WhyChooseUs />
      <Service />
      <Testimonials />
      <Footer />
      <CTA />
      <Gallery />

    </>
  );
}

export default Home;