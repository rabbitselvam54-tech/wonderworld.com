import React from 'react';
import { motion } from 'motion/react';
import { Heart, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DESTINATIONS } from '../constants';

export default function Wishlist() {
  // Simulated wishlist state
  const [wishlist, setWishlist] = React.useState(DESTINATIONS.slice(0, 2));

  const removeItem = (id: string) => {
    setWishlist(wishlist.filter(item => item.id !== id));
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="mb-16">
        <h1 className="text-5xl md:text-7xl font-serif mb-6">Your Wishlist</h1>
        <p className="text-zinc-400 text-lg max-w-2xl font-light">
          The places that have captured your heart. Ready to make them a reality?
        </p>
      </div>

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishlist.map((dest) => (
            <motion.div 
              key={dest.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-morphism rounded-3xl overflow-hidden group"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => removeItem(dest.id)}
                  className="absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif mb-2">{dest.name}, {dest.country}</h3>
                <p className="text-zinc-500 text-sm mb-6 line-clamp-2">{dest.description}</p>
                <div className="flex items-center justify-between">
                  <div className="text-white font-bold">${dest.price}</div>
                  <Link 
                    to="/booking"
                    className="text-white text-sm font-semibold flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    Book Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24">
          <Heart className="w-16 h-16 text-zinc-800 mx-auto mb-6" />
          <h2 className="text-2xl font-serif mb-4">Your wishlist is empty</h2>
          <p className="text-zinc-500 mb-8">Start exploring and save your favorite destinations here.</p>
          <Link 
            to="/destinations"
            className="bg-white text-zinc-950 px-8 py-3 rounded-full font-bold hover:bg-zinc-200 transition-colors"
          >
            Explore Destinations
          </Link>
        </div>
      )}
    </div>
  );
}
