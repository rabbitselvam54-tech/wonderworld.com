import React from 'react';
import { motion } from 'motion/react';
import { User, Settings, LogOut, Package, Heart, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const user = {
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
    memberSince: "January 2024"
  };

  const bookings = [
    { id: '1', destination: 'Santorini, Greece', date: 'June 12, 2024', status: 'Confirmed', price: '$2,499' },
    { id: '2', destination: 'Kyoto, Japan', date: 'October 05, 2024', status: 'Pending', price: '$3,200' }
  ];

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          <div className="text-center p-8 glass-morphism rounded-3xl">
            <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 border-2 border-white/10">
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h3 className="text-xl font-serif font-bold">{user.name}</h3>
            <p className="text-zinc-500 text-sm mb-4">{user.email}</p>
            <div className="text-xs text-zinc-600 uppercase tracking-widest">Member since {user.memberSince}</div>
          </div>

          <nav className="space-y-2">
            {[
              { icon: User, label: "Profile", active: true },
              { icon: Package, label: "My Bookings" },
              { icon: Heart, label: "Wishlist" },
              { icon: Settings, label: "Settings" },
              { icon: LogOut, label: "Logout", color: "text-red-400" }
            ].map((item, i) => (
              <button 
                key={i}
                className={`w-full flex items-center gap-4 px-6 py-3 rounded-xl text-sm font-medium transition-colors ${
                  item.active ? "bg-white text-zinc-950" : "text-zinc-400 hover:bg-white/5 hover:text-white"
                } ${item.color || ""}`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-12">
          <section>
            <h2 className="text-3xl font-serif mb-8">Recent Bookings</h2>
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking.id} className="glass-morphism p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{booking.destination}</h4>
                      <p className="text-zinc-500 text-sm">{booking.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <div className="text-white font-bold">{booking.price}</div>
                      <div className={`text-xs font-semibold uppercase tracking-widest ${
                        booking.status === 'Confirmed' ? "text-emerald-400" : "text-yellow-400"
                      }`}>
                        {booking.status}
                      </div>
                    </div>
                    <button className="bg-white/5 border border-white/10 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-white/10 transition-colors">
                      Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-serif mb-8">Recommended for You</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative aspect-video rounded-3xl overflow-hidden group cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800" 
                  alt="Bali" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h4 className="text-white font-serif text-xl">Bali, Indonesia</h4>
                  <p className="text-zinc-400 text-sm">Based on your interest in tropical islands</p>
                </div>
              </div>
              <div className="relative aspect-video rounded-3xl overflow-hidden group cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1520637102912-2df6bb2aec6d?auto=format&fit=crop&q=80&w=800" 
                  alt="Iceland" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h4 className="text-white font-serif text-xl">Reykjavik, Iceland</h4>
                  <p className="text-zinc-400 text-sm">Perfect for your next adventure</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
