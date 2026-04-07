import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Clock, Banknote, Play, X } from 'lucide-react';

interface RoutesProps {
  t: any;
  lang: string;
  routes: any[];
  handleBooking: (route?: any) => void;
  selectedRoute: any;
  setSelectedRoute: (route: any) => void;
}

export function Routes({ t, lang, routes, handleBooking, selectedRoute, setSelectedRoute }: RoutesProps) {
  const [showAllRoutes, setShowAllRoutes] = useState(false);

  return (
    <>
      <section id="routes" className="py-24 bg-neutral-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">{t.routes.title}</h2>
              <p className="text-neutral-500 max-w-2xl">{t.routes.desc}</p>
            </div>
            <button 
              onClick={() => setShowAllRoutes(!showAllRoutes)}
              className="text-emerald-600 font-medium flex items-center gap-1 hover:text-emerald-700 transition-colors"
            >
              {showAllRoutes ? t.routes.showLess : t.routes.showAll} <ArrowRight className={`w-4 h-4 transition-transform ${showAllRoutes ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {(showAllRoutes ? routes : routes.slice(0, 4)).map((route, index) => (
              <motion.div 
                key={route.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setSelectedRoute(route)}
                className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-emerald-900/10 transition-all border border-neutral-100"
              >
                <div className="relative h-72 overflow-hidden">
                  <img 
                    src={route.image} 
                    alt={route.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white mb-2">{route.title}</h3>
                    <p className="text-white/90 text-sm line-clamp-2">{route.shortDesc}</p>
                  </div>
                  <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-bold text-emerald-700">
                    {route.price}
                  </div>
                </div>
                <div className="p-6 flex items-center justify-between bg-white">
                  <div className="flex items-center gap-4 text-sm text-neutral-500 font-medium">
                    <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-emerald-600" /> {route.duration}</span>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBooking(route);
                    }}
                    className="px-4 py-2 rounded-full bg-emerald-50 text-emerald-600 font-medium flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors"
                  >
                    {t.routes.bookRoute}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Route Details Modal */}
      <AnimatePresence>
        {selectedRoute && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRoute(null)}
              className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <button 
                onClick={() => setSelectedRoute(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/20 hover:bg-black/40 backdrop-blur-md text-white rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto flex-1">
                {/* Video/Hero Section of Modal */}
                <div className="relative h-64 md:h-96 bg-neutral-900 group cursor-pointer">
                  {/* Using a placeholder image with a play button overlay to simulate a video player */}
                  <img 
                    src={selectedRoute.image} 
                    alt={selectedRoute.title} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-emerald-600/90 hover:bg-emerald-500 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-transform group-hover:scale-110 shadow-xl shadow-emerald-900/30">
                      <Play className="w-8 h-8 ml-1" fill="currentColor" />
                    </div>
                  </div>
                </div>

                <div className="p-8 md:p-12">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-3">{selectedRoute.title}</h2>
                      <p className="text-lg text-neutral-500">{selectedRoute.shortDesc}</p>
                    </div>
                    <div className="flex flex-col gap-2 shrink-0 bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
                      <div className="flex items-center gap-3 text-neutral-700">
                        <Clock className="w-5 h-5 text-emerald-600" />
                        <span className="font-medium">{selectedRoute.duration}</span>
                      </div>
                      <div className="flex items-center gap-3 text-neutral-700">
                        <Banknote className="w-5 h-5 text-emerald-600" />
                        <span className="font-bold text-lg">{selectedRoute.price}</span>
                      </div>
                    </div>
                  </div>

                  <div className="prose prose-lg text-neutral-600 mb-12 max-w-none">
                    <p className="leading-relaxed">{selectedRoute.details}</p>
                  </div>

                  {selectedRoute.itinerary && selectedRoute.itinerary.length > 0 && (
                    <div className="mb-12">
                      <h3 className="text-2xl font-bold text-neutral-900 mb-8">
                        {lang === 'mn' ? 'Аяллын хөтөлбөр' : lang === 'en' ? 'Itinerary' : '여행 일정'}
                      </h3>
                      <div className="space-y-8">
                        {selectedRoute.itinerary.map((day: any, index: number) => (
                          <div key={index} className="flex flex-col md:flex-row gap-6 bg-white rounded-2xl p-6 border border-neutral-100 shadow-sm">
                            <div className="md:w-1/3 shrink-0">
                              <div className="relative h-48 md:h-full min-h-[12rem] rounded-xl overflow-hidden">
                                <img 
                                  src={selectedRoute.itineraryImages?.[index] || selectedRoute.image} 
                                  alt={`Day ${day.day}`} 
                                  className="absolute inset-0 w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg font-bold text-emerald-700 shadow-sm">
                                  {lang === 'mn' ? `${day.day}-р өдөр` : lang === 'en' ? `Day ${day.day}` : `${day.day}일차`}
                                </div>
                              </div>
                            </div>
                            <div className="md:w-2/3 flex flex-col justify-center">
                              <h4 className="text-xl font-bold text-neutral-900 mb-3">{day.title}</h4>
                              <p className="text-neutral-600 leading-relaxed">{day.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <h3 className="text-2xl font-bold text-neutral-900 mb-6">{t.routes.gallery}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {selectedRoute.gallery.map((img: string, i: number) => (
                      <div key={i} className="relative h-48 rounded-2xl overflow-hidden group">
                        <img 
                          src={img} 
                          alt={`Gallery ${i}`} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-12 flex justify-end">
                    <button 
                      onClick={() => handleBooking(selectedRoute)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl text-lg font-bold transition-colors shadow-lg shadow-emerald-600/20 w-full md:w-auto"
                    >
                      {t.routes.bookRoute}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
