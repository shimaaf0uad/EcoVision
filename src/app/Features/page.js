"use client";
import Header from '../components/_component/Header';
import FeaturesGrid from '../components/_component/FeaturesGrid';
import Footer from '../components/_component/Footer';
import ScrollToTop from '../components/_component/ScrollToTop';

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main className="pt-24"><FeaturesGrid /></main>
      <ScrollToTop />
      <Footer />
    </>
  );
}