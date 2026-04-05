/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from 'react';
import { 
  Instagram, 
  Facebook, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Utensils, 
  Calendar, 
  Users,
  MessageCircle,
  ExternalLink,
  Menu as MenuIcon,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Reveal animations
      revealRefs.current.forEach((ref) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight * 0.85;
          if (isVisible) {
            ref.classList.add('active');
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToRevealRefs = (el: HTMLElement | null) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  const dishes = [
    { name: "Dynamite Prawns", desc: "Crispy prawns in a fiery house sauce", price: "From PKR 1,000", emoji: "🍤" },
    { name: "Crunchy Honey Beef", desc: "Wok-fried beef with a sticky sweet glaze", price: "From PKR 1,000", emoji: "🥩" },
    { name: "Tom Yum Soup", desc: "Classic Thai lemongrass broth, rich and aromatic", price: "From PKR 1,000", emoji: "🥣" },
    { name: "California Maki", desc: "Fresh sushi rolls, chef's selection", price: "From PKR 1,000", emoji: "🍣" },
    { name: "Nasi Goreng", desc: "Indonesian-style fried rice, bold and fragrant", price: "From PKR 1,000", emoji: "🍚" },
    { name: "Korean Bao Buns", desc: "Steamed bao with Korean chili-glazed filling", price: "From PKR 1,000", emoji: "🥟" },
  ];

  const categories = [
    { name: "Korean", icon: "🇰🇷", id: "korean" },
    { name: "Japanese", icon: "🇯🇵", id: "japanese" },
    { name: "Thai", icon: "🇹🇭", id: "thai" },
    { name: "Chinese", icon: "🇨🇳", id: "chinese" },
  ];

  const experiences = [
    { title: "Indoor & Outdoor Seating", icon: "🪑", desc: "Choose between our moody interior or the vibrant F-11 terrace." },
    { title: "Live Sports Screenings", icon: "🏏", desc: "Catch the biggest matches live on our big screens with friends." },
    { title: "Delivery via Foodpanda", icon: "🛵", desc: "Enjoy the SOHO experience from the comfort of your home." },
  ];

  const galleryItems = [
    { label: "Sushi Spread", emoji: "🍣" },
    { label: "Outdoor Terrace", emoji: "🌿" },
    { label: "Hot Pot Night", emoji: "🍲" },
    { label: "Korean Bao", emoji: "🥟" },
    { label: "Teppanyaki Live", emoji: "🔥" },
    { label: "Iftar Buffet", emoji: "🌙" },
  ];

  const testimonials = [
    { text: "The Dynamite Prawns are the best I've had in Islamabad. Generous portions, incredible flavors.", author: "Waleed J." },
    { text: "Sushi, Korean, Chinese — everything was at par. A go-to for Pan Asian in the city.", author: "Google Reviewer" },
    { text: "Amazing indoor and outdoor seating. The hotpot experience in winter is unbeatable.", author: "Ayesha A." },
  ];

  return (
    <div className="relative overflow-x-hidden">
      {/* Sticky Navbar */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-soho-black/95 py-4 shadow-xl border-b border-soho-gold/20' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-3xl font-display font-bold tracking-tighter text-soho-gold leading-none">SOHO</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/60 mt-1 hidden sm:block">Pan Asian Cuisine</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#menu" className="text-sm uppercase tracking-widest gold-hover">Menu</a>
            <a href="#gallery" className="text-sm uppercase tracking-widest gold-hover">Gallery</a>
            <a href="#reserve" className="text-sm uppercase tracking-widest gold-hover">Reserve</a>
            <a href="#find-us" className="text-sm uppercase tracking-widest gold-hover">Find Us</a>
            <a 
              href="https://www.foodpanda.pk/restaurant/l4sv/soho-pan-asian-cuisine" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-soho-jade text-white text-[10px] font-bold px-4 py-2 uppercase tracking-widest hover:bg-white hover:text-soho-jade transition-all"
            >
              Order Now
            </a>
          </div>

          <button className="md:hidden text-soho-gold" onClick={() => setMobileMenuOpen(true)}>
            <MenuIcon size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-soho-black flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-3xl font-display font-bold text-soho-gold">SOHO</span>
              <button onClick={() => setMobileMenuOpen(false)} className="text-white">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col space-y-8 text-2xl font-display">
              <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="gold-hover">Menu</a>
              <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="gold-hover">Gallery</a>
              <a href="#reserve" onClick={() => setMobileMenuOpen(false)} className="gold-hover">Reserve</a>
              <a href="#find-us" onClick={() => setMobileMenuOpen(false)} className="gold-hover">Find Us</a>
              <a 
                href="https://www.foodpanda.pk/restaurant/l4sv/soho-pan-asian-cuisine" 
                target="_blank" 
                className="text-soho-jade"
              >
                Order Online
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/asian-fusion/1920/1080?blur=5')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-soho-black/80 via-soho-black/60 to-soho-black"></div>
        <div className="absolute inset-0 hero-gradient"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-soho-gold uppercase tracking-[0.4em] text-xs mb-6"
          >
            Authentic Pan Asian Cuisine
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl font-display font-bold mb-8 leading-tight"
          >
            A Journey Across Asia, <br />
            <span className="text-soho-gold italic">One Dish at a Time.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto"
          >
            Korean · Japanese · Thai · Chinese — F-11 Markaz, Islamabad
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <a href="#menu" className="btn-gold w-full sm:w-auto">View Menu</a>
            <a href="#reserve" className="btn-outline w-full sm:w-auto">Reserve a Table</a>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-[1px] h-12 bg-gradient-to-b from-soho-gold to-transparent"></div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 reveal" ref={addToRevealRefs}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-soho-gold uppercase tracking-widest text-sm mb-4">Our Story</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-8">Reimagined for Islamabad.</h3>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              SOHO brings together the bold flavors of Korea, the elegance of Japan, the warmth of Thailand, and the richness of China — all in the heart of F-11 Markaz. 
            </p>
            <p className="text-white/70 text-lg leading-relaxed mb-10">
              Whether you're here for a sushi date, a family hotpot, or a corporate dinner, SOHO is Islamabad's home for authentic Pan Asian dining.
            </p>
            <div className="flex items-center space-x-4 text-soho-gold">
              <MapPin size={20} />
              <span className="text-sm tracking-widest uppercase">Paris Plaza, F-11 Markaz</span>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] bg-gradient-to-tr from-soho-jade/20 to-soho-gold/20 border border-soho-gold/10 flex items-center justify-center overflow-hidden">
              <div className="text-8xl opacity-20">🥢</div>
              <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/soho-interior/800/1000')] bg-cover bg-center mix-blend-overlay"></div>
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 border border-soho-gold/30 hidden md:block"></div>
          </div>
        </div>
      </section>

      {/* Signature Dishes */}
      <section id="menu" className="py-24 bg-black/40 px-6 reveal" ref={addToRevealRefs}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-soho-gold uppercase tracking-widest text-sm mb-4">Chef's Selection</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">Signature Dishes</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dishes.map((dish, idx) => (
              <div key={idx} className="glass-card group hover:border-soho-gold/40 transition-all duration-500 overflow-hidden">
                <div className="aspect-video bg-soho-black flex items-center justify-center relative overflow-hidden">
                  <div className="text-5xl group-hover:scale-110 transition-transform duration-500">{dish.emoji}</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-soho-black to-transparent opacity-60"></div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xl font-display font-bold text-white group-hover:text-soho-gold transition-colors">{dish.name}</h4>
                    <span className="text-[10px] text-soho-gold uppercase tracking-widest border border-soho-gold/30 px-2 py-1">{dish.price}</span>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed">{dish.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button className="btn-outline">Download Full Menu</button>
          </div>
        </div>
      </section>

      {/* Cuisine Banner */}
      <section className="bg-soho-black border-y border-soho-gold/20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4">
          {categories.map((cat, idx) => (
            <button 
              key={idx} 
              className={`flex items-center justify-center space-x-4 py-12 border-r border-soho-gold/10 last:border-r-0 hover:bg-soho-gold/5 transition-all group`}
            >
              <span className="text-3xl group-hover:scale-125 transition-transform">{cat.icon}</span>
              <span className="uppercase tracking-[0.3em] text-xs font-bold text-white/60 group-hover:text-soho-gold">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 px-6 reveal" ref={addToRevealRefs}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-soho-gold uppercase tracking-widest text-sm mb-4">The Experience</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">Dine In. Unwind. Come Back.</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {experiences.map((exp, idx) => (
              <div key={idx} className="text-center p-8 border border-white/5 hover:border-soho-gold/20 transition-all">
                <div className="text-5xl mb-8">{exp.icon}</div>
                <h4 className="text-xl font-display font-bold mb-4">{exp.title}</h4>
                <p className="text-white/60 leading-relaxed">{exp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 bg-black/20 px-6 reveal" ref={addToRevealRefs}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-soho-gold uppercase tracking-widest text-sm mb-4">Visual Journey</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">Gallery</h3>
          </div>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {galleryItems.map((item, idx) => (
              <div key={idx} className="relative group overflow-hidden break-inside-avoid">
                <div className="aspect-[4/3] bg-soho-black/50 border border-white/5 flex items-center justify-center">
                  <div className="text-6xl opacity-30">{item.emoji}</div>
                  <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/soho-gallery-'+idx+'/600/800')] bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
                </div>
                <div className="absolute inset-0 bg-soho-black/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                  <span className="text-soho-gold font-display text-2xl italic">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section id="reserve" className="py-24 px-6 relative reveal" ref={addToRevealRefs}>
        <div className="absolute inset-0 bg-soho-jade/5 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="text-soho-gold uppercase tracking-widest text-sm mb-4">Reservations</h2>
          <h3 className="text-4xl md:text-6xl font-display font-bold mb-12">Your Table is Waiting.</h3>
          
          <form className="grid md:grid-cols-2 gap-6 text-left mb-12">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Full Name</label>
              <input type="text" placeholder="Enter your name" className="w-full bg-white/5 border border-white/10 p-4 focus:border-soho-gold outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Phone Number</label>
              <input type="tel" placeholder="+92 3XX XXXXXXX" className="w-full bg-white/5 border border-white/10 p-4 focus:border-soho-gold outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Date</label>
              <input type="date" className="w-full bg-white/5 border border-white/10 p-4 focus:border-soho-gold outline-none transition-all" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Time</label>
                <input type="time" className="w-full bg-white/5 border border-white/10 p-4 focus:border-soho-gold outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Guests</label>
                <select className="w-full bg-white/5 border border-white/10 p-4 focus:border-soho-gold outline-none transition-all appearance-none">
                  <option>1 Person</option>
                  <option>2 People</option>
                  <option>4 People</option>
                  <option>6+ People</option>
                </select>
              </div>
            </div>
            <button type="submit" className="md:col-span-2 btn-gold mt-4">Confirm Reservation</button>
          </form>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 pt-8 border-t border-white/10">
            <div className="flex items-center space-x-4">
              <Phone className="text-soho-gold" size={24} />
              <span className="text-xl font-display">+92 308-000-7646</span>
            </div>
            <a 
              href="https://wa.me/923080007646" 
              target="_blank" 
              className="flex items-center space-x-3 bg-[#25D366] text-white px-6 py-3 rounded-full hover:scale-105 transition-transform"
            >
              <MessageCircle size={20} />
              <span className="font-bold">WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-black/40 px-6 reveal" ref={addToRevealRefs}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="p-10 border border-soho-gold/10 relative">
                <div className="text-soho-gold text-4xl font-serif absolute top-4 left-4 opacity-20">"</div>
                <p className="text-white/70 italic mb-8 relative z-10 leading-relaxed">
                  {t.text}
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-[1px] bg-soho-gold"></div>
                  <span className="text-xs uppercase tracking-widest text-soho-gold font-bold">{t.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="find-us" className="bg-soho-black pt-24 pb-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-24">
          <div className="md:col-span-1">
            <span className="text-4xl font-display font-bold text-soho-gold mb-6 block">SOHO</span>
            <p className="text-white/50 text-sm leading-relaxed mb-8">
              Authentic Pan Asian Cuisine. Reimagined for Islamabad. Experience the best of Korea, Japan, Thailand, and China.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com/sohoisb" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-soho-gold hover:text-soho-gold transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-soho-gold hover:text-soho-gold transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h5 className="text-soho-gold uppercase tracking-widest text-xs font-bold mb-8">Location</h5>
            <div className="space-y-4 text-white/60 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-soho-gold shrink-0" />
                <span>Shop No. 11-12, Ground Floor, Paris Plaza, F-11 Markaz, Islamabad</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-soho-gold shrink-0" />
                <span>+92 308-000-7646</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-soho-gold shrink-0" />
                <span>sohoisb@gmail.com</span>
              </div>
            </div>
          </div>

          <div>
            <h5 className="text-soho-gold uppercase tracking-widest text-xs font-bold mb-8">Hours</h5>
            <div className="space-y-4 text-white/60 text-sm">
              <div className="flex items-start space-x-3">
                <Clock size={18} className="text-soho-gold shrink-0" />
                <div>
                  <p className="font-bold text-white">Daily</p>
                  <p>12:00 PM – 11:30 PM</p>
                </div>
              </div>
              <p className="text-[10px] text-soho-gold uppercase tracking-widest mt-4">Open for Lunch & Dinner</p>
            </div>
          </div>

          <div>
            <h5 className="text-soho-gold uppercase tracking-widest text-xs font-bold mb-8">Quick Links</h5>
            <div className="flex flex-col space-y-4 text-sm text-white/60">
              <a href="#menu" className="hover:text-soho-gold transition-colors">Menu</a>
              <a href="#gallery" className="hover:text-soho-gold transition-colors">Gallery</a>
              <a href="#reserve" className="hover:text-soho-gold transition-colors">Reservations</a>
              <a href="https://sohoisb.pk" className="hover:text-soho-gold transition-colors flex items-center space-x-2">
                <span>Official Website</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/30">
            &copy; {new Date().getFullYear()} SOHO Islamabad. All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/923080007646" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center"
      >
        <MessageCircle size={28} />
      </a>
      <Analytics />
    </div>
  );
}
