import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Tent, Globe, Menu, X } from 'lucide-react';
import { Language } from '../translations';

interface HeaderProps {
  t: any;
  lang: Language;
  setLang: (lang: Language) => void;
  headerActive: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  scrollToSection: (id: string) => void;
  handleBooking: () => void;
  setForceHeader: (force: boolean) => void;
}

export function Header({
  t,
  lang,
  setLang,
  headerActive,
  mobileMenuOpen,
  setMobileMenuOpen,
  scrollToSection,
  handleBooking,
  setForceHeader
}: HeaderProps) {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        headerActive ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => { 
          setMobileMenuOpen(false); 
          setForceHeader(true);
          setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' }); 
            setTimeout(() => setForceHeader(false), 1500);
          }, 350);
        }}>
          <Tent className={`w-8 h-8 ${headerActive ? 'text-emerald-600' : 'text-white'}`} />
          <span className={`text-2xl font-bold tracking-tight ${headerActive ? 'text-neutral-900' : 'text-white'}`}>
            Camporay
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('about')} className={`text-sm font-medium transition-colors hover:text-emerald-500 ${headerActive ? 'text-neutral-600' : 'text-white/90'}`}>{t.nav.about}</button>
          <button onClick={() => scrollToSection('advantages')} className={`text-sm font-medium transition-colors hover:text-emerald-500 ${headerActive ? 'text-neutral-600' : 'text-white/90'}`}>{t.nav.advantages}</button>
          <button onClick={() => scrollToSection('routes')} className={`text-sm font-medium transition-colors hover:text-emerald-500 ${headerActive ? 'text-neutral-600' : 'text-white/90'}`}>{t.nav.routes}</button>
          <button onClick={() => scrollToSection('footer')} className={`text-sm font-medium transition-colors hover:text-emerald-500 ${headerActive ? 'text-neutral-600' : 'text-white/90'}`}>{t.nav.contact}</button>
          
          {/* Language Switcher */}
          <div className="relative">
            <button 
              onClick={() => setLangOpen(!langOpen)}
              className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-emerald-500 ${headerActive ? 'text-neutral-600' : 'text-white/90'}`}
            >
              <Globe className="w-4 h-4" />
              {lang === 'mn' ? 'MON' : lang === 'en' ? 'EN' : 'KO'}
            </button>
            
            <AnimatePresence>
              {langOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full right-0 mt-2 w-32 bg-white rounded-xl shadow-xl border border-neutral-100 overflow-hidden py-1"
                >
                  <button onClick={() => { setLang('mn'); setLangOpen(false); }} className={`block w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 hover:text-emerald-600 ${lang === 'mn' ? 'text-emerald-600 font-bold' : 'text-neutral-700'}`}>MON</button>
                  <button onClick={() => { setLang('en'); setLangOpen(false); }} className={`block w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 hover:text-emerald-600 ${lang === 'en' ? 'text-emerald-600 font-bold' : 'text-neutral-700'}`}>EN</button>
                  <button onClick={() => { setLang('ko'); setLangOpen(false); }} className={`block w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 hover:text-emerald-600 ${lang === 'ko' ? 'text-emerald-600 font-bold' : 'text-neutral-700'}`}>KO</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button onClick={() => handleBooking()} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors shadow-lg shadow-emerald-600/20">
            {t.nav.book}
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <div className="relative">
            <button 
              onClick={() => setMobileLangOpen(!mobileLangOpen)}
              className={`flex items-center gap-1 text-sm font-medium transition-colors ${headerActive ? 'text-neutral-600' : 'text-white/90'}`}
            >
              <Globe className="w-4 h-4" />
              {lang === 'mn' ? 'MON' : lang === 'en' ? 'EN' : 'KO'}
            </button>
            
            <AnimatePresence>
              {mobileLangOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full right-0 mt-2 w-32 bg-white rounded-xl shadow-xl border border-neutral-100 overflow-hidden py-1"
                >
                  <button onClick={() => { setLang('mn'); setMobileLangOpen(false); }} className={`block w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 hover:text-emerald-600 ${lang === 'mn' ? 'text-emerald-600 font-bold' : 'text-neutral-700'}`}>MON</button>
                  <button onClick={() => { setLang('en'); setMobileLangOpen(false); }} className={`block w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 hover:text-emerald-600 ${lang === 'en' ? 'text-emerald-600 font-bold' : 'text-neutral-700'}`}>EN</button>
                  <button onClick={() => { setLang('ko'); setMobileLangOpen(false); }} className={`block w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 hover:text-emerald-600 ${lang === 'ko' ? 'text-emerald-600 font-bold' : 'text-neutral-700'}`}>KO</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button 
            className="p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className={`w-6 h-6 ${headerActive ? 'text-neutral-900' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${headerActive ? 'text-neutral-900' : 'text-white'}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-neutral-100 overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              <button onClick={() => scrollToSection('about')} className="text-left text-neutral-600 font-medium py-2">{t.nav.about}</button>
              <button onClick={() => scrollToSection('advantages')} className="text-left text-neutral-600 font-medium py-2">{t.nav.advantages}</button>
              <button onClick={() => scrollToSection('routes')} className="text-left text-neutral-600 font-medium py-2">{t.nav.routes}</button>
              <button onClick={() => scrollToSection('footer')} className="text-left text-neutral-600 font-medium py-2">{t.nav.contact}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
