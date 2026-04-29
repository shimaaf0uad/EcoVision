"use client";

import { useState, useEffect } from "react";
import Header from "./components/_component/Header";
import Hero from "./components/_component/Hero";
import AboutSection from "./components/_component/AboutSection";
import FeaturesGrid from "./components/_component/FeaturesGrid";
import ScrollToTop from './components/_component/ScrollToTop';
import AIInsights from "./components/_component/AIInsights ";
import ESGCompliance from "./components/_component/ESGCompliance";
import Testimonials from "./components/_component/Testimonials";
import Pricing from "./components/_component/Pricing";
import Footer from "./components/_component/Footer";
export default function HomePage() {
// Arabic
  const [language, setLanguage] = useState("ar");

  // Rtl-ltr
  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  return (
    <>
    
      <Header language={language} setLanguage={setLanguage} />
      
      <main>
        <Hero language={language} />
        <AboutSection/>
          <FeaturesGrid />
        <AIInsights />
        <ESGCompliance/>
        <Testimonials />
        <Pricing/>
        <Footer/>

      </main>
      <ScrollToTop />
    </>
    
  );
}