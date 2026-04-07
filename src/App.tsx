/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { translations, Language } from './translations';
import { advantagesBase, routesBase } from './lib/data';

import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Advantages } from './components/Advantages';
import { Routes } from './components/Routes';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

export default function App() {
  const [lang, setLang] = useState<Language>('mn');
  const t = translations[lang];

  // Merge base data with translations
  const advantages = advantagesBase.map((adv, i) => ({
    ...adv,
    title: t.advantages.items[i].title,
    desc: t.advantages.items[i].desc,
  }));

  const routes = routesBase.map((route, i) => ({
    ...route,
    title: t.routes.items[i].title,
    shortDesc: t.routes.items[i].shortDesc,
    details: t.routes.items[i].details,
    duration: t.routes.items[i].duration,
    itinerary: t.routes.items[i].itinerary,
  }));

  const [selectedRoute, setSelectedRoute] = useState<typeof routes[0] | null>(null);
  const [bookingRoute, setBookingRoute] = useState<typeof routes[0] | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [forceHeader, setForceHeader] = useState(false);

  const handleBooking = (route?: typeof routes[0]) => {
    setBookingRoute(route || null);
    setIsBookingModalOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      setIsScrolled(scrollPosition > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedRoute) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedRoute]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setForceHeader(true);
    // Цэс хаагдах анимейшн (300ms) дуустал хүлээгээд дараа нь scroll хийх (үсрэх үед гацах, алга болохоос сэргийлнэ)
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      // Scroll хийж дуустал (1.5 секунд) header-ийг цагаан хэвээр нь барих
      setTimeout(() => setForceHeader(false), 1500);
    }, 350);
  };

  const headerActive = isScrolled || mobileMenuOpen || forceHeader;

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900 selection:bg-emerald-200 selection:text-emerald-900">
      <Header 
        t={t} 
        lang={lang} 
        setLang={setLang} 
        headerActive={headerActive} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
        scrollToSection={scrollToSection} 
        handleBooking={handleBooking} 
        setForceHeader={setForceHeader} 
      />

      <Hero t={t} scrollToSection={scrollToSection} />
      
      <About t={t} />

      <Advantages t={t} advantages={advantages} />

      <Routes 
        t={t} 
        lang={lang}
        routes={routes} 
        handleBooking={handleBooking} 
        selectedRoute={selectedRoute} 
        setSelectedRoute={setSelectedRoute} 
      />

      <Footer t={t} />

      <BookingModal 
        t={t}
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        route={bookingRoute}
        allRoutes={routes}
      />
    </div>
  );
}
