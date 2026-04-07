import React from 'react';
import { Tent, Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

interface FooterProps {
  t: any;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer id="footer" className="bg-neutral-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Tent className="w-8 h-8 text-emerald-500" />
              <span className="text-2xl font-bold tracking-tight">Camporay</span>
            </div>
            <p className="text-neutral-400 max-w-md leading-relaxed mb-8">
              {t.footer.desc}
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">{t.footer.linksTitle}</h4>
            <ul className="space-y-4 text-neutral-400">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.about}</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.routes}</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.terms}</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">{t.footer.faq}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">{t.footer.contactTitle}</h4>
            <ul className="space-y-4 text-neutral-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>{t.footer.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>+976 7700-0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>info@camporay.mn</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row items-center justify-between text-neutral-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Camporay Travel. {t.footer.rights}</p>
          <p className="mt-2 md:mt-0">Designed with ❤️ for Travelers</p>
        </div>
      </div>
    </footer>
  );
}
