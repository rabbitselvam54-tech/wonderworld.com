import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, CreditCard, Send, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Booking() {
  const [step, setStep] = React.useState(1);
  const [formData, setFormData] = React.useState({
    destination: '',
    date: '',
    travelers: '1',
    name: '',
    email: '',
    specialRequests: ''
  });

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif mb-4">Book Your Trip</h1>
          <p className="text-zinc-400">Complete the form below to start your journey.</p>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-white/10 -translate-y-1/2 z-0" />
          {[1, 2, 3].map((s) => (
            <div 
              key={s}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center relative z-10 transition-all duration-500",
                step >= s ? "bg-white text-zinc-950" : "bg-zinc-900 text-zinc-500 border border-white/10"
              )}
            >
              {step > s ? <CheckCircle2 className="w-6 h-6" /> : s}
            </div>
          ))}
        </div>

        <motion.div 
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-morphism rounded-3xl p-8 md:p-12"
        >
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif mb-6">Trip Details</h2>
              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm text-zinc-400 mb-2 block">Destination</span>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/20"
                    value={formData.destination}
                    onChange={(e) => setFormData({...formData, destination: e.target.value})}
                  >
                    <option value="" className="bg-zinc-900">Select a destination</option>
                    <option value="santorini" className="bg-zinc-900">Santorini, Greece</option>
                    <option value="kyoto" className="bg-zinc-900">Kyoto, Japan</option>
                    <option value="bali" className="bg-zinc-900">Bali, Indonesia</option>
                  </select>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-sm text-zinc-400 mb-2 block">Travel Date</span>
                    <input 
                      type="date" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/20"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm text-zinc-400 mb-2 block">Travelers</span>
                    <input 
                      type="number" 
                      min="1"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/20"
                      value={formData.travelers}
                      onChange={(e) => setFormData({...formData, travelers: e.target.value})}
                    />
                  </label>
                </div>
              </div>
              <button 
                onClick={handleNext}
                className="w-full bg-white text-zinc-950 py-4 rounded-xl font-bold hover:bg-zinc-200 transition-colors mt-8"
              >
                Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-serif mb-6">Personal Information</h2>
              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm text-zinc-400 mb-2 block">Full Name</span>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/20"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </label>
                <label className="block">
                  <span className="text-sm text-zinc-400 mb-2 block">Email Address</span>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/20"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </label>
                <label className="block">
                  <span className="text-sm text-zinc-400 mb-2 block">Special Requests</span>
                  <textarea 
                    rows={3}
                    placeholder="Dietary requirements, accessibility, etc."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/20"
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({...formData, specialRequests: e.target.value})}
                  />
                </label>
              </div>
              <div className="flex gap-4 mt-8">
                <button 
                  onClick={handleBack}
                  className="flex-1 bg-white/5 text-white py-4 rounded-xl font-bold hover:bg-white/10 transition-colors"
                >
                  Back
                </button>
                <button 
                  onClick={handleNext}
                  className="flex-1 bg-white text-zinc-950 py-4 rounded-xl font-bold hover:bg-zinc-200 transition-colors"
                >
                  Confirm Details
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h2 className="text-3xl font-serif mb-4">Booking Confirmed!</h2>
              <p className="text-zinc-400 mb-8 max-w-sm mx-auto">
                Thank you for booking with WanderWorld. A confirmation email has been sent to {formData.email}.
              </p>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-left mb-8">
                <div className="text-xs text-zinc-500 uppercase tracking-widest mb-4">Summary</div>
                <div className="flex justify-between mb-2">
                  <span className="text-zinc-400">Destination</span>
                  <span className="text-white font-medium capitalize">{formData.destination}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-zinc-400">Date</span>
                  <span className="text-white font-medium">{formData.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Travelers</span>
                  <span className="text-white font-medium">{formData.travelers}</span>
                </div>
              </div>
              <button 
                onClick={() => window.location.href = '/'}
                className="bg-white text-zinc-950 px-8 py-3 rounded-full font-bold hover:bg-zinc-200 transition-colors"
              >
                Back to Home
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
