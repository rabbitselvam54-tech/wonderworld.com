import React from 'react';
import { motion } from 'motion/react';
import { Filter, Search, MapPin, Star } from 'lucide-react';
import { DESTINATIONS } from '../constants';
import { cn } from '../lib/utils';

export default function Destinations() {
  const [filter, setFilter] = React.useState('All');
  const [search, setSearch] = React.useState('');

  const continents = ['All', 'Europe', 'Asia', 'Americas', 'Africa', 'Oceania'];

  const filteredDestinations = DESTINATIONS.filter(dest => {
    const matchesFilter = filter === 'All' || dest.continent === filter;
    const matchesSearch = dest.name.toLowerCase().includes(search.toLowerCase()) || 
                         dest.country.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <h1 className="text-5xl md:text-7xl font-serif mb-6">World Destinations</h1>
        <p className="text-zinc-400 text-lg max-w-2xl font-light">
          From the sun-drenched coasts of the Mediterranean to the mystical temples of the East, discover your next chapter.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
        <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
          {continents.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap",
                filter === c 
                  ? "bg-white text-zinc-950" 
                  : "bg-white/5 text-zinc-400 hover:bg-white/10"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search country or city..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full pl-12 pr-6 py-3 text-sm focus:outline-none focus:border-white/20"
          />
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDestinations.map((dest, idx) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="group"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl mb-6">
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-2 text-white/80 text-xs font-semibold uppercase tracking-widest mb-2">
                  <MapPin className="w-3 h-3" /> {dest.country}
                </div>
                <h3 className="text-2xl font-serif text-white mb-2">{dest.name}</h3>
                <p className="text-zinc-300 text-sm line-clamp-2 mb-4 font-light opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-500">
                  {dest.description}
                </p>
                <button className="bg-white text-zinc-950 px-6 py-2 rounded-full text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-500 delay-100">
                  Explore Now
                </button>
              </div>

              <div className="absolute top-6 right-6 glass-morphism px-3 py-1 rounded-full flex items-center gap-1">
                <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                <span className="text-xs font-bold">{dest.rating}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredDestinations.length === 0 && (
        <div className="text-center py-24">
          <p className="text-zinc-500 italic">No destinations found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
