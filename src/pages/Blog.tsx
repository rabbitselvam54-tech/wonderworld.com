import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../constants';

export default function Blog() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <h1 className="text-5xl md:text-7xl font-serif mb-6">Travel Insights</h1>
        <p className="text-zinc-400 text-lg max-w-2xl font-light">
          Stories, tips, and guides from our global community of explorers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {BLOG_POSTS.map((post, idx) => (
          <motion.article 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden mb-8">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 glass-morphism px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-widest">
                {post.category}
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-zinc-500 text-xs font-medium mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" /> {post.date}
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" /> {post.author}
              </div>
            </div>

            <h2 className="text-3xl font-serif mb-4 group-hover:text-zinc-300 transition-colors leading-tight">
              {post.title}
            </h2>
            <p className="text-zinc-400 mb-6 leading-relaxed">
              {post.excerpt}
            </p>
            
            <button className="text-white font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
              Read More <ArrowRight className="w-4 h-4" />
            </button>
          </motion.article>
        ))}
      </div>

      {/* Newsletter Signup */}
      <section className="mt-32 glass-morphism rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-4xl font-serif mb-6">Get Travel Inspiration in Your Inbox</h2>
          <p className="text-zinc-400 mb-10">Join 50,000+ travelers who receive our weekly curated guides and secret deals.</p>
          <div className="flex flex-col md:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-white/5 border border-white/10 rounded-2xl px-8 py-4 text-white focus:outline-none focus:border-white/20 flex-grow"
            />
            <button className="bg-white text-zinc-950 px-10 py-4 rounded-2xl font-bold hover:bg-zinc-200 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
