/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  MapPin, 
  Clock, 
  Users, 
  Star, 
  ChevronRight, 
  ShieldCheck, 
  Compass, 
  Headphones, 
  Award,
  Instagram,
  Facebook,
  Twitter,
  Mail,
  ArrowRight
} from 'lucide-react';

// --- Types ---

interface Destination {
  id: number;
  name: string;
  country: string;
  image: string;
  description: string;
  price: number;
}

interface Tour {
  id: number;
  title: string;
  duration: string;
  groupSize: string;
  difficulty: string;
  rating: number;
  price: number;
  image: string;
}

interface Testimonial {
  id: number;
  name: string;
  country: string;
  avatar: string;
  quote: string;
  rating: number;
}

// --- Data ---

const DESTINATIONS: Destination[] = [
  {
    id: 1,
    name: "Uluwatu Temple",
    country: "Bali",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    description: "Experience the spiritual heart of Bali with breathtaking cliffside views and traditional dance.",
    price: 1250
  },
  {
    id: 2,
    name: "Eiffel Tower",
    country: "Paris",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    description: "The city of lights awaits with its timeless elegance, world-class cuisine, and romantic charm.",
    price: 2100
  },
  {
    id: 3,
    name: "Oia Village",
    country: "Santorini",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
    description: "Iconic blue domes and white-washed walls overlooking the deep blue Aegean Sea.",
    price: 1850
  },
  {
    id: 4,
    name: "Shibuya Crossing",
    country: "Tokyo",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
    description: "A neon-lit journey through the perfect blend of ancient tradition and futuristic innovation.",
    price: 2400
  },
  {
    id: 5,
    name: "Ari Atoll",
    country: "Maldives",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    description: "Pristine turquoise waters and overwater villas in the ultimate tropical paradise.",
    price: 3200
  },
  {
    id: 6,
    name: "Lost City",
    country: "Machu Picchu",
    image: "https://images.unsplash.com/photo-1587590227264-0ac64ce63ce8?auto=format&fit=crop&w=800&q=80",
    description: "Uncover the mysteries of the Incas amidst the clouds of the majestic Andes mountains.",
    price: 1600
  }
];

const TOURS: Tour[] = [
  {
    id: 1,
    title: "Alpine Peaks Expedition",
    duration: "10 Days",
    groupSize: "Max 8",
    difficulty: "Moderate",
    rating: 4.9,
    price: 4500,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Sahara Starry Nights",
    duration: "7 Days",
    groupSize: "Max 12",
    difficulty: "Easy",
    rating: 4.8,
    price: 2800,
    image: "https://images.unsplash.com/photo-1509059852496-f3822ae057bf?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Amazon Jungle Trek",
    duration: "12 Days",
    groupSize: "Max 6",
    difficulty: "Strenuous",
    rating: 5.0,
    price: 3900,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Amalfi Coast Sailing",
    duration: "8 Days",
    groupSize: "Max 10",
    difficulty: "Easy",
    rating: 4.7,
    price: 5200,
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80"
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Elena Richardson",
    country: "United Kingdom",
    avatar: "https://i.pravatar.cc/150?u=elena",
    quote: "Wanderlust transformed our honeymoon into a cinematic experience. Every detail was curated with such elegance and care.",
    rating: 5
  },
  {
    id: 2,
    name: "Marcus Chen",
    country: "Singapore",
    avatar: "https://i.pravatar.cc/150?u=marcus",
    quote: "The expert guides provided insights you simply can't find in books. A truly authentic journey through the heart of Japan.",
    rating: 5
  },
  {
    id: 3,
    name: "Sophia Martinez",
    country: "Spain",
    avatar: "https://i.pravatar.cc/150?u=sophia",
    quote: "I've traveled with many agencies, but none match the level of personalized service and luxury that Wanderlust offers.",
    rating: 5
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Tours', href: '#tours' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="text-2xl font-serif font-bold tracking-widest text-white">
          WANDER<span className="text-gold">LUST</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm uppercase tracking-widest text-white/80 hover:text-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-gold hover:bg-[#B8985E] text-midnight px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all transform hover:scale-105">
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-midnight border-t border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-serif text-white hover:text-gold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-gold text-midnight w-full py-3 rounded-lg font-bold uppercase tracking-widest">
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80" 
          alt="Hero Destination" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-midnight/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block text-gold uppercase tracking-[0.3em] mb-6 text-sm md:text-base font-bold"
        >
          Bespoke Luxury Travel
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-serif text-white mb-8 leading-tight"
        >
          The World Awaits.<br />
          <span className="italic">Are You Ready?</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/80 max-w-2xl mx-auto mb-10 text-lg md:text-xl font-light leading-relaxed"
        >
          Curating extraordinary journeys for the discerning traveler. From hidden gems to iconic landmarks, we design experiences that redefine luxury.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-4"
        >
          <button className="bg-gold hover:bg-[#B8985E] text-midnight px-10 py-4 rounded-full font-bold uppercase tracking-widest transition-all flex items-center gap-2 group">
            Explore Destinations
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full font-bold uppercase tracking-widest transition-all">
            Our Story
          </button>
        </motion.div>
      </div>

      {/* Floating Particles (Simulated with CSS) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-px h-12 bg-linear-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
};

const FeaturedDestinations = () => {
  return (
    <section id="destinations" className="py-24 bg-ivory">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-gold uppercase tracking-widest font-bold text-sm mb-4 block">Curated Collections</span>
            <h2 className="text-4xl md:text-6xl font-serif text-midnight">Featured Destinations</h2>
          </div>
          <button className="text-midnight font-bold uppercase tracking-widest text-sm flex items-center gap-2 group border-b border-midnight/20 pb-1">
            View All Destinations
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS.map((dest, index) => (
            <motion.div 
              key={dest.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-xl"
            >
              <div className="relative h-[400px] overflow-hidden">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-midnight/20 group-hover:bg-gold/40 transition-colors duration-500" />
                <div className="absolute top-6 left-6">
                  <span className="bg-white/90 backdrop-blur-sm text-midnight px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                    {dest.country}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-serif text-midnight mb-3">{dest.name}</h3>
                <p className="text-midnight/60 text-sm mb-6 line-clamp-2">
                  {dest.description}
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-midnight/40 uppercase tracking-widest block">From</span>
                    <span className="text-xl font-bold text-midnight">${dest.price.toLocaleString()}</span>
                  </div>
                  <button className="bg-midnight text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gold hover:text-midnight transition-colors">
                    Explore
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const features = [
    {
      icon: <Award className="text-gold" size={40} />,
      title: "Expert Guides",
      desc: "Our local experts bring destinations to life with deep historical and cultural knowledge."
    },
    {
      icon: <Compass className="text-gold" size={40} />,
      title: "Custom Itineraries",
      desc: "Every journey is tailored to your unique preferences, ensuring a truly personal experience."
    },
    {
      icon: <Headphones className="text-gold" size={40} />,
      title: "24/7 Support",
      desc: "Travel with peace of mind knowing our dedicated concierge team is always just a call away."
    },
    {
      icon: <ShieldCheck className="text-gold" size={40} />,
      title: "Best Price Guarantee",
      desc: "Unmatched luxury at the most competitive rates, with exclusive perks for our members."
    }
  ];

  return (
    <section id="about" className="py-24 bg-midnight text-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-gold uppercase tracking-widest font-bold text-sm mb-4 block">The Wanderlust Standard</span>
          <h2 className="text-4xl md:text-6xl font-serif mb-6">Why Travel With Us?</h2>
          <p className="text-white/60 text-lg font-light">
            We don't just book trips; we craft legacies. Discover the difference of traveling with a partner who values your time and dreams as much as you do.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="mb-6 inline-block p-4 rounded-2xl bg-white/5 group-hover:bg-gold/10 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif mb-4">{feature.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PopularTours = () => {
  return (
    <section id="tours" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-16">
          <div>
            <span className="text-gold uppercase tracking-widest font-bold text-sm mb-4 block">Exclusive Experiences</span>
            <h2 className="text-4xl md:text-6xl font-serif text-midnight">Popular Tours</h2>
          </div>
        </div>

        <div className="flex gap-8 overflow-x-auto pb-12 hide-scrollbar snap-x">
          {TOURS.map((tour) => (
            <div 
              key={tour.id}
              className="min-w-[320px] md:min-w-[400px] snap-start group"
            >
              <div className="relative h-[300px] rounded-2xl overflow-hidden mb-6">
                <img 
                  src={tour.image} 
                  alt={tour.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                  <span className="bg-midnight/80 backdrop-blur-md text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                    {tour.duration}
                  </span>
                  <div className="flex items-center gap-1 bg-gold px-3 py-1 rounded-full text-midnight text-xs font-bold">
                    <Star size={12} fill="currentColor" />
                    {tour.rating}
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-serif text-midnight mb-4 group-hover:text-gold transition-colors">{tour.title}</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-midnight/60 text-sm">
                  <Users size={16} className="text-gold" />
                  {tour.groupSize}
                </div>
                <div className="flex items-center gap-2 text-midnight/60 text-sm">
                  <Clock size={16} className="text-gold" />
                  {tour.difficulty}
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-midnight/5">
                <span className="text-2xl font-bold text-midnight">${tour.price.toLocaleString()}</span>
                <button className="text-midnight font-bold uppercase tracking-widest text-xs flex items-center gap-2 group">
                  View Details
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-ivory">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-widest font-bold text-sm mb-4 block">Client Stories</span>
          <h2 className="text-4xl md:text-6xl font-serif text-midnight">What Our Travelers Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <motion.div 
              key={t.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-lg relative"
            >
              <div className="flex items-center gap-1 text-gold mb-6">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-midnight/70 italic mb-8 text-lg leading-relaxed">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full border-2 border-gold/20" />
                <div>
                  <h4 className="font-bold text-midnight">{t.name}</h4>
                  <span className="text-xs text-midnight/40 uppercase tracking-widest">{t.country}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => {
  return (
    <section className="py-24 bg-gold-gradient relative overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-midnight/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-serif text-midnight mb-8">Join the Inner Circle</h2>
          <p className="text-midnight/70 text-lg mb-12 max-w-2xl mx-auto">
            Subscribe to receive curated travel inspiration, exclusive member-only offers, and early access to our most sought-after tours.
          </p>
          
          <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your Email Address" 
              className="flex-1 bg-white/90 backdrop-blur-sm border-none rounded-full px-8 py-4 text-midnight focus:ring-2 focus:ring-midnight/20 outline-none"
              required
            />
            <button className="bg-midnight text-white hover:bg-midnight/90 px-10 py-4 rounded-full font-bold uppercase tracking-widest transition-all whitespace-nowrap">
              Get Exclusive Travel Deals
            </button>
          </form>
          <p className="mt-6 text-midnight/40 text-xs uppercase tracking-widest">
            By subscribing, you agree to our Privacy Policy and Terms of Service.
          </p>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-midnight text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div>
            <a href="#home" className="text-3xl font-serif font-bold tracking-widest text-white mb-8 block">
              WANDER<span className="text-gold">LUST</span>
            </a>
            <p className="text-white/50 leading-relaxed mb-8">
              Crafting extraordinary journeys for the world's most discerning travelers since 2010. We believe travel should be as unique as you are.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-gold hover:text-midnight transition-all"><Instagram size={20} /></a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-gold hover:text-midnight transition-all"><Facebook size={20} /></a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-gold hover:text-midnight transition-all"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold uppercase tracking-widest font-bold text-sm mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Destinations', 'Tours', 'About Us', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/50 hover:text-gold transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-gold uppercase tracking-widest font-bold text-sm mb-8">Destinations</h4>
            <ul className="space-y-4">
              {['Bali, Indonesia', 'Paris, France', 'Santorini, Greece', 'Tokyo, Japan', 'Maldives'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/50 hover:text-gold transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold uppercase tracking-widest font-bold text-sm mb-8">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="text-gold shrink-0" size={20} />
                <span className="text-white/50">123 Luxury Lane, Mayfair,<br />London, W1J 7JZ</span>
              </li>
              <li className="flex items-center gap-4">
                <Headphones className="text-gold shrink-0" size={20} />
                <span className="text-white/50">+44 (0) 20 7946 0000</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-gold shrink-0" size={20} />
                <span className="text-white/50">concierge@wanderlust.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/30 text-sm">
            © 2026 WANDERLUST Luxury Travel Agency. All rights reserved.
          </p>
          <div className="flex items-center gap-8 text-white/30 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedDestinations />
      <WhyChooseUs />
      <PopularTours />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}
