import React from 'react';
import { motion } from 'motion/react';
import { Target, Heart, Globe, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <section className="mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-tight">Our Story</h1>
            <p className="text-zinc-400 text-xl font-light leading-relaxed mb-8">
              WanderWorld was born from a simple belief: that travel should be more than just visiting a place—it should be about transformation.
            </p>
            <p className="text-zinc-500 leading-relaxed mb-8">
              Founded in 2015 by a group of passionate explorers, we've spent the last decade scouring the globe for the most authentic, luxurious, and soul-stirring experiences. Our mission is to connect the modern traveler with the heart of every destination.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" 
                alt="Team" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 glass-morphism p-8 rounded-3xl hidden md:block">
              <div className="text-4xl font-serif mb-1">10+</div>
              <div className="text-zinc-400 text-sm uppercase tracking-widest">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4 italic">Our Values</h2>
          <div className="w-24 h-px bg-white/20 mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Target, title: "Precision", text: "Every detail of your journey is meticulously planned to ensure perfection." },
            { icon: Heart, title: "Passion", text: "We love what we do, and it shows in every itinerary we create." },
            { icon: Globe, title: "Sustainability", text: "We are committed to preserving the beauty of the world for future generations." }
          ].map((v, i) => (
            <div key={i} className="text-center p-8 glass-morphism rounded-3xl">
              <v.icon className="w-10 h-10 mx-auto mb-6 text-white" />
              <h3 className="text-xl font-serif mb-4">{v.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4 italic">The Team</h2>
          <div className="w-24 h-px bg-white/20 mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { name: "Julian Vane", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
            { name: "Sophia Chen", role: "Head of Experience", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400" },
            { name: "Marcus Thorne", role: "Lead Explorer", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" },
            { name: "Elena Rossi", role: "Cultural Director", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" }
          ].map((m, i) => (
            <div key={i} className="text-center group">
              <div className="aspect-square rounded-full overflow-hidden mb-6 grayscale group-hover:grayscale-0 transition-all duration-500">
                <img src={m.img} alt={m.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <h4 className="text-white font-semibold">{m.name}</h4>
              <p className="text-zinc-500 text-sm">{m.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
