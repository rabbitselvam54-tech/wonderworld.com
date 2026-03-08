import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Heart, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Packages', path: '/packages' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-morphism rounded-full px-8 py-3">
        <Link to="/" className="flex items-center gap-2">
          <Compass className="w-8 h-8 text-white" />
          <span className="text-xl font-serif font-bold tracking-tight">WanderWorld</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-white",
                location.pathname === link.path ? "text-white" : "text-zinc-400"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link to="/wishlist" className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Heart className="w-5 h-5 text-zinc-400 hover:text-white" />
          </Link>
          <Link to="/dashboard" className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <User className="w-5 h-5 text-zinc-400 hover:text-white" />
          </Link>
          <Link 
            to="/booking" 
            className="bg-white text-zinc-950 px-6 py-2 rounded-full text-sm font-semibold hover:bg-zinc-200 transition-colors"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-6 right-6 glass-morphism rounded-2xl p-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-medium",
                  location.pathname === link.path ? "text-white" : "text-zinc-400"
                )}
              >
                {link.name}
              </Link>
            ))}
            <hr className="border-white/10" />
            <div className="flex items-center justify-between">
              <Link to="/wishlist" className="flex items-center gap-2 text-zinc-400">
                <Heart className="w-5 h-5" /> Wishlist
              </Link>
              <Link to="/dashboard" className="flex items-center gap-2 text-zinc-400">
                <User className="w-5 h-5" /> Account
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
