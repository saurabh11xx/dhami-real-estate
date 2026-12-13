import React from 'react';
import SeoHead from '../components/common/SeoHead';
import Hero from '../components/home/Hero';
import AboutIntro from '../components/home/AboutIntro';
import FeaturedProjects from '../components/home/FeaturedProjects';
import ServicesGrid from '../components/home/ServicesGrid';
import PropertyCategories from '../components/home/PropertyCategories';
import FeaturedProperties from '../components/home/FeaturedProperties';
import AreasGrid from '../components/home/AreasGrid';
import WhyChooseUs from '../components/home/WhyChooseUs';
import ContactSection from '../components/home/ContactSection';
import { getLocalBusinessSchema } from '../config/seo';

export default function Home() {
  return (
    <>
      <SeoHead
        title="Dhami Real Estate & Construction | Trusted Property Consultants in Noida & Delhi NCR"
        description="Looking to buy, sell, or rent property in Noida or Greater Noida? Dhami Real Estate & Construction offers personal guidance, verified listings, and genuine local expertise."
        canonical="https://dhamirealestate.com/"
        schema={getLocalBusinessSchema()}
      />

      {/* Hero Section with Live Discovery Control */}
      <Hero />

      {/* Introduction to Advisory Ethos */}
      <AboutIntro />

      {/* Flagship Projects Specialisation: Wave Amore & Godrej Woods */}
      <FeaturedProjects />

      {/* Property Categories (Visual Grid) */}
      <PropertyCategories />

      {/* Featured Properties Inventory */}
      <FeaturedProperties />

      {/* Core Services Section */}
      <ServicesGrid />

      {/* Geographic Areas Covered */}
      <AreasGrid />

      {/* Why Choose Us & 5-Step Process */}
      <WhyChooseUs />

      {/* Verified Office Details & Consultation Form */}
      <ContactSection />
    </>
  );
}
