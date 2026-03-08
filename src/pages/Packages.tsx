import React from 'react';
import { motion } from 'motion/react';
import { Clock, Tag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PACKAGES } from '../constants';

export default function Packages() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16 text-center">
        <h1 className="text-5xl md:text-7xl font-serif mb-6">Curated Packages</h1>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">
          Experience the world with our meticulously planned all-inclusive journeys.
        </p>
      </div>

      <div className="space-y-20">
        {PACKAGES.map((pkg, idx) => (
          <motion.div 
            key={pkg.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
              <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-2xl">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </div>

            <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2 text-zinc-500 text-sm font-medium">
                  <Clock className="w-4 h-4" /> {pkg.duration}
                </div>
                <div className="w-1 h-1 bg-zinc-700 rounded-full" />
                <div className="flex items-center gap-2 text-zinc-500 text-sm font-medium">
                  <Tag className="w-4 h-4" /> From ${pkg.price}
                </div>
              </div>

              <h2 className="text-4xl font-serif mb-6">{pkg.title}</h2>
              
              <div className="space-y-8 mb-10">
                <div>
                  <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Highlights</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {pkg.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-3 text-zinc-400 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-white" /> {h}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Sample Itinerary</h4>
                  <div className="space-y-4">
                    {pkg.itinerary.map((item) => (
                      <div key={item.day} className="flex gap-4">
                        <div className="text-white font-serif text-xl opacity-20">0{item.day}</div>
                        <div>
                          <h5 className="text-white font-medium mb-1">{item.title}</h5>
                          <p className="text-zinc-500 text-sm leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <Link 
                  to="/booking"
                  className="bg-white text-zinc-950 px-8 py-4 rounded-full font-bold hover:bg-zinc-200 transition-all hover:scale-105"
                >
                  Book This Package
                </Link>
                <button className="text-white font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Full Itinerary <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
