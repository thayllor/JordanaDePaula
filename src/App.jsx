import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import FirstVisit from "./components/FirstVisit";
import Treatments from "./components/Treatments";
import Differentials from "./components/Differentials";
import Reviews from "./components/Reviews";
import Location from "./components/Location";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsappButton from "./components/WhatsappButton";
import PrivacyPolicy from "./components/PrivacyPolicy";

function HomePage() {
  useEffect(() => {
    const targets = document.querySelectorAll(
      ".hero-content, .hero-media, .about-image, .about-content, .first-visit-heading, .visit-step, .reviews-heading, .review-card, .differentials-grid, .location-heading, .location-media, .contact-container, .footer-container",
    );
    if (!("IntersectionObserver" in window)) return undefined;

    document.body.classList.add("has-reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    targets.forEach((target, index) => {
      if (!target.classList.contains("treatment-mouth")) {
        target.classList.add("reveal-on-scroll");
        target.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 75}ms`);
      }
      observer.observe(target);
    });
    return () => {
      observer.disconnect();
      document.body.classList.remove("has-reveal");
    };
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <FirstVisit />
      <Treatments />
      <Reviews />
      <Differentials />
      <Location />
      <Contact />
      <Footer />
      <WhatsappButton />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/privacidade" element={<PrivacyPolicy />} />
    </Routes>
  );
}

export default App;
