"use client";
import Header from '../components/_component/Header';
import HowItWorks from '../components/_component/AboutSection'; // ده البديل لـ كيف نعمل
import Footer from '../components/_component/Footer';
import ScrollToTop from '../components/_component/ScrollToTop';

export default function HowItWorksPage() {
  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        <HowItWorks />
      </main>
      <ScrollToTop />
      <Footer />
    </>
  );
}