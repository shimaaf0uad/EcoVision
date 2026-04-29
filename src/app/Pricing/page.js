"use client";
import Header from '../components/_component/Header';
import Pricing from '../components/_component/Pricing';
import Footer from '../components/_component/Footer';
import ScrollToTop from '../components/_component/ScrollToTop';

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="pt-24"><Pricing /></main>
      <ScrollToTop />
      <Footer />
    </>
  );
}