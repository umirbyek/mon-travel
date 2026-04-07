import React from 'react';
import { motion } from 'motion/react';

interface AdvantagesProps {
  t: any;
  advantages: any[];
}

export function Advantages({ t, advantages }: AdvantagesProps) {
  return (
    <section id="advantages" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">{t.advantages.title}</h2>
          <p className="text-neutral-500 max-w-2xl mx-auto">{t.advantages.desc}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((adv, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-neutral-50 rounded-2xl p-8 border border-neutral-100 hover:border-emerald-100 hover:shadow-xl hover:shadow-emerald-900/5 transition-all group"
            >
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <adv.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">{adv.title}</h3>
              <p className="text-neutral-600 leading-relaxed">{adv.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
