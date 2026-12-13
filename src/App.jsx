import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import BuyProperty from './pages/BuyProperty';
import SellProperty from './pages/SellProperty';
import RentalProperties from './pages/RentalProperties';
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import Areas from './pages/Areas';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/buy-property" element={<BuyProperty />} />
        <Route path="/services/sell-property" element={<SellProperty />} />
        <Route path="/services/rental-properties" element={<RentalProperties />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/properties/:slug" element={<PropertyDetail />} />
        <Route path="/areas" element={<Areas />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
