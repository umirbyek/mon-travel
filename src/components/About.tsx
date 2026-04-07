import React from 'react';
import { motion } from 'motion/react';

interface AboutProps {
  t: any;
}

export function About({ t }: AboutProps) {
  return (
    <section id="about" className="py-24 bg-neutral-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://loremflickr.com/800/1000/mongolia,nature/all" 
                alt="About Camporay" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-emerald-900/10" />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">{t.about.title}</h2>
            <p className="text-lg text-neutral-600 leading-relaxed mb-10">
              {t.about.desc}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {t.about.stats.map((stat: any, index: number) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 text-center">
                  <div className="text-3xl font-bold text-emerald-600 mb-2">{stat.value}</div>
                  <div className="text-sm text-neutral-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
