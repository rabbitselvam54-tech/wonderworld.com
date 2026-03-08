import { Link } from 'react-router-dom';
import { Compass, Instagram, Twitter, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <Compass className="w-8 h-8 text-white" />
            <span className="text-xl font-serif font-bold tracking-tight">WanderWorld</span>
          </Link>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Crafting extraordinary travel experiences for the modern explorer. Discover the world's most beautiful destinations with WanderWorld.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li><Link to="/destinations" className="hover:text-white transition-colors">Destinations</Link></li>
            <li><Link to="/packages" className="hover:text-white transition-colors">Travel Packages</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Travel Blog</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link to="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Newsletter</h4>
          <p className="text-zinc-400 text-sm mb-4">Subscribe to get travel tips and exclusive offers.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-white/20 flex-grow"
            />
            <button className="bg-white text-zinc-950 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-zinc-200 transition-colors">
              Join
            </button>
          </div>
          <div className="flex gap-4 mt-8">
            <Instagram className="w-5 h-5 text-zinc-400 hover:text-white cursor-pointer transition-colors" />
            <Twitter className="w-5 h-5 text-zinc-400 hover:text-white cursor-pointer transition-colors" />
            <Facebook className="w-5 h-5 text-zinc-400 hover:text-white cursor-pointer transition-colors" />
            <Mail className="w-5 h-5 text-zinc-400 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center text-zinc-500 text-xs">
        © {new Date().getFullYear()} WanderWorld Travel. All rights reserved.
      </div>
    </footer>
  );
}
