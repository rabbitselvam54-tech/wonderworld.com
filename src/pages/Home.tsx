import React from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Calendar, Users, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DESTINATIONS, PACKAGES } from '../constants';
import { getTravelRecommendations } from '../services/aiService';

export default function Home() {
  const [aiInput, setAiInput] = React.useState('');
  const [aiResults, setAiResults] = React.useState<any[]>([]);
  const [isAiLoading, setIsAiLoading] = React.useState(false);

  const handleAiSearch = async () => {
    if (!aiInput.trim()) return;
    setIsAiLoading(true);
    const results = await getTravelRecommendations(aiInput);
    setAiResults(results);
    setIsAiLoading(false);
  };

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero" 
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 tracking-tight"
          >
            Escape to the <br /> <span className="italic font-normal">Extraordinary</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-200 mb-12 max-w-2xl mx-auto font-light"
          >
            Discover curated luxury travel experiences across the globe. From hidden gems to iconic landmarks.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-morphism p-4 rounded-2xl md:rounded-full flex flex-col md:flex-row items-center gap-4 max-w-3xl mx-auto"
          >
            <div className="flex items-center gap-3 px-4 w-full md:w-auto">
              <MapPin className="text-zinc-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Where to?" 
                className="bg-transparent border-none focus:outline-none text-white placeholder:text-zinc-500 w-full"
              />
            </div>
            <div className="hidden md:block w-px h-8 bg-white/10" />
            <div className="flex items-center gap-3 px-4 w-full md:w-auto">
              <Calendar className="text-zinc-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="When?" 
                className="bg-transparent border-none focus:outline-none text-white placeholder:text-zinc-500 w-full"
              />
            </div>
            <div className="hidden md:block w-px h-8 bg-white/10" />
            <div className="flex items-center gap-3 px-4 w-full md:w-auto">
              <Users className="text-zinc-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Travelers" 
                className="bg-transparent border-none focus:outline-none text-white placeholder:text-zinc-500 w-full"
              />
            </div>
            <button className="bg-white text-zinc-950 p-4 md:p-3 rounded-full hover:bg-zinc-200 transition-colors w-full md:w-auto flex items-center justify-center">
              <Search className="w-5 h-5" />
            </button>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Featured Destinations</h2>
            <p className="text-zinc-400 max-w-md">Explore our hand-picked selection of the world's most stunning locations.</p>
          </div>
          <Link to="/destinations" className="text-white flex items-center gap-2 hover:gap-3 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DESTINATIONS.slice(0, 3).map((dest, idx) => (
            <motion.div 
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl mb-4">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-4 right-4 glass-morphism px-3 py-1 rounded-full text-xs font-medium">
                  {dest.type}
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold mb-1">{dest.name}</h3>
                  <p className="text-zinc-400 text-sm">{dest.country}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-semibold">${dest.price}</p>
                  <div className="flex items-center gap-1 text-xs text-zinc-400">
                    <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" /> {dest.rating}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI Recommendation Section */}
      <section className="py-24 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass-morphism rounded-3xl p-8 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-3xl rounded-full -mr-32 -mt-32" />
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif mb-6">AI Travel Concierge</h2>
              <p className="text-zinc-400 mb-8">Tell us what you're looking for, and our AI will suggest the perfect destinations for your next adventure.</p>
              
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <input 
                  type="text" 
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="e.g. A quiet beach getaway with great food and hiking" 
                  className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-white/20 flex-grow"
                />
                <button 
                  onClick={handleAiSearch}
                  disabled={isAiLoading}
                  className="bg-white text-zinc-950 px-8 py-4 rounded-xl font-bold hover:bg-zinc-200 transition-colors disabled:opacity-50"
                >
                  {isAiLoading ? "Thinking..." : "Get Suggestions"}
                </button>
              </div>

              {aiResults.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
                >
                  {aiResults.map((res, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                      <h4 className="text-white font-semibold mb-2">{res.name}, {res.country}</h4>
                      <p className="text-zinc-400 text-sm italic">"{res.reason}"</p>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Packages */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Curated Packages</h2>
          <p className="text-zinc-400 max-w-xl mx-auto">All-inclusive experiences designed for the discerning traveler.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PACKAGES.map((pkg, idx) => (
            <motion.div 
              key={pkg.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-morphism rounded-3xl overflow-hidden flex flex-col md:flex-row"
            >
              <div className="md:w-1/2 h-64 md:h-auto">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 md:w-1/2 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">{pkg.duration}</div>
                  <h3 className="text-2xl font-serif mb-4">{pkg.title}</h3>
                  <ul className="space-y-2 mb-6">
                    {pkg.highlights.map((h, i) => (
                      <li key={i} className="text-zinc-400 text-sm flex items-center gap-2">
                        <div className="w-1 h-1 bg-white rounded-full" /> {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div>
                    <span className="text-zinc-500 text-sm">From</span>
                    <div className="text-2xl font-bold text-white">${pkg.price}</div>
                  </div>
                  <Link 
                    to={`/packages/${pkg.id}`}
                    className="bg-white text-zinc-950 px-6 py-2 rounded-full text-sm font-semibold hover:bg-zinc-200 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4 italic">Traveler Stories</h2>
            <div className="w-24 h-px bg-white/20 mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: "Sarah Jenkins", role: "Adventure Seeker", text: "WanderWorld completely changed how I plan my trips. The attention to detail in their curated packages is unmatched." },
              { name: "Michael Chen", role: "Luxury Traveler", text: "The Santorini escape was pure magic. Every recommendation felt personal and perfectly suited to our tastes." },
              { name: "Emma Thompson", role: "Solo Explorer", text: "As a solo traveler, I felt supported and inspired. Their guides are the best I've ever used." }
            ].map((t, i) => (
              <div key={i} className="text-center">
                <p className="text-zinc-300 italic mb-8 text-lg leading-relaxed">"{t.text}"</p>
                <h4 className="text-white font-semibold">{t.name}</h4>
                <p className="text-zinc-500 text-sm">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto relative rounded-[3rem] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2000" 
            alt="CTA" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 text-center py-24 px-6">
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">Ready for your next <br /> <span className="italic">adventure?</span></h2>
            <Link 
              to="/booking"
              className="inline-block bg-white text-zinc-950 px-10 py-4 rounded-full text-lg font-bold hover:bg-zinc-200 transition-all hover:scale-105"
            >
              Start Planning Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
