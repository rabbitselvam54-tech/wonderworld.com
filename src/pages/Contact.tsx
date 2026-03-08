import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-tight">Get in <br /> <span className="italic">Touch</span></h1>
          <p className="text-zinc-400 text-xl font-light leading-relaxed mb-12">
            Have a question about a destination or need help planning your next escape? Our travel experts are here to help.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 glass-morphism rounded-full flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-zinc-500 text-xs uppercase tracking-widest mb-1">Email Us</div>
                <div className="text-white font-medium">hello@wanderworld.com</div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 glass-morphism rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-zinc-500 text-xs uppercase tracking-widest mb-1">Call Us</div>
                <div className="text-white font-medium">+1 (555) 123-4567</div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 glass-morphism rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-zinc-500 text-xs uppercase tracking-widest mb-1">Visit Us</div>
                <div className="text-white font-medium">123 Explorer Way, London, UK</div>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <div className="text-zinc-500 text-xs uppercase tracking-widest mb-6">Our Global Presence</div>
            <div className="relative aspect-video rounded-3xl overflow-hidden glass-morphism">
              <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
                <div className="relative w-full h-full opacity-30">
                  {/* Simple SVG World Map Placeholder */}
                  <svg viewBox="0 0 1000 500" className="w-full h-full fill-white">
                    <path d="M150,150 Q200,100 250,150 T350,150 T450,150 T550,150 T650,150 T750,150 T850,150" />
                    <circle cx="200" cy="200" r="5" className="animate-pulse fill-white" />
                    <circle cx="450" cy="300" r="5" className="animate-pulse fill-white" />
                    <circle cx="700" cy="150" r="5" className="animate-pulse fill-white" />
                  </svg>
                </div>
                <div className="absolute inset-0 flex items-center justify-center flex-col text-center p-6">
                  <MapPin className="w-8 h-8 text-white mb-4" />
                  <p className="text-white font-serif text-lg">Visit our flagship office in London</p>
                  <p className="text-zinc-500 text-sm">Or connect with our 12 global hubs</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <div className="text-zinc-500 text-xs uppercase tracking-widest mb-6">Follow Our Journey</div>
            <div className="flex gap-6">
              <Instagram className="w-6 h-6 text-zinc-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 text-zinc-400 hover:text-white cursor-pointer transition-colors" />
              <Facebook className="w-6 h-6 text-zinc-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-morphism rounded-[3rem] p-8 md:p-12"
        >
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="block">
                <span className="text-sm text-zinc-400 mb-2 block">First Name</span>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/20"
                />
              </label>
              <label className="block">
                <span className="text-sm text-zinc-400 mb-2 block">Last Name</span>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/20"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-sm text-zinc-400 mb-2 block">Email Address</span>
              <input 
                type="email" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/20"
              />
            </label>
            <label className="block">
              <span className="text-sm text-zinc-400 mb-2 block">Subject</span>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/20">
                <option className="bg-zinc-900">General Inquiry</option>
                <option className="bg-zinc-900">Booking Support</option>
                <option className="bg-zinc-900">Partnerships</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm text-zinc-400 mb-2 block">Message</span>
              <textarea 
                rows={5}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/20"
              />
            </label>
            <button className="w-full bg-white text-zinc-950 py-4 rounded-xl font-bold hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2">
              Send Message <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
