import React from 'react';
import { motion } from 'motion/react';
import { Compass, Mail, Lock, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = React.useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <img 
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000" 
          alt="Background" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="text-center mb-12">
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <Compass className="w-10 h-10 text-white" />
            <span className="text-2xl font-serif font-bold tracking-tight text-white">WanderWorld</span>
          </Link>
          <h1 className="text-4xl font-serif text-white mb-2">
            {isLogin ? "Welcome Back" : "Join the Journey"}
          </h1>
          <p className="text-zinc-400">
            {isLogin ? "Sign in to access your curated travel world." : "Create an account to start exploring the extraordinary."}
          </p>
        </div>

        <div className="glass-morphism rounded-[2.5rem] p-8 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <label className="block">
                <span className="text-sm text-zinc-400 mb-2 block">Full Name</span>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-white/20"
                  required
                />
              </label>
            )}
            <label className="block">
              <span className="text-sm text-zinc-400 mb-2 block">Email Address</span>
              <div className="relative">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl pl-16 pr-6 py-4 text-white focus:outline-none focus:border-white/20"
                  required
                />
              </div>
            </label>
            <label className="block">
              <span className="text-sm text-zinc-400 mb-2 block">Password</span>
              <div className="relative">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl pl-16 pr-6 py-4 text-white focus:outline-none focus:border-white/20"
                  required
                />
              </div>
            </label>

            {isLogin && (
              <div className="text-right">
                <button type="button" className="text-xs text-zinc-500 hover:text-white transition-colors">
                  Forgot password?
                </button>
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-white text-zinc-950 py-4 rounded-2xl font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2"
            >
              {isLogin ? "Sign In" : "Create Account"} <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/10 text-center">
            <p className="text-zinc-500 text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-white font-semibold hover:underline"
              >
                {isLogin ? "Sign up" : "Sign in"}
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
