import { motion } from 'motion/react';
import { Search, ChevronRight, TrendingUp, Award, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROPERTIES } from '../constants';

export default function Home() {
  const featured = PROPERTIES.slice(0, 3);

  return (
    <div id="home-page" className="overflow-hidden bg-navy">
      {/* Hero Section */}
      <section id="hero" className="hero-gradient h-screen flex items-center justify-center relative">
        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-8xl font-serif mb-4 leading-tight tracking-tighter"
          >
            Find Your Place in <span className="italic gold-text">Bengal.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl font-light mb-12 text-white/70 tracking-widest uppercase"
          >
            Expert guidance for buyers and sellers in Kolkata & Durgapur.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white rounded-full p-2 flex flex-col md:flex-row items-center gap-2 max-w-3xl mx-auto shadow-2xl"
          >
            <div className="flex-1 flex px-6 py-2 border-r border-gray-200 w-full">
              <div className="flex flex-col items-start">
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Location</span>
                <input 
                  type="text" 
                  placeholder="Kolkata or Durgapur?" 
                  className="bg-transparent text-navy outline-none font-medium placeholder:text-navy/30"
                />
              </div>
            </div>
            <div className="flex-1 hidden md:flex px-6 py-2 border-r border-gray-200">
               <div className="flex flex-col items-start">
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Price Range</span>
                <span className="text-navy font-medium">₹20L - ₹2Cr+</span>
              </div>
            </div>
            <button className="btn-gold !rounded-full px-10 py-4 w-full md:w-auto">Search</button>
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section id="trust-strip" className="bg-navy-light/20 py-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-8 opacity-30 grayscale invert">
          <span className="text-xl font-serif tracking-[0.2em]">ET REALTY</span>
          <span className="text-xl font-serif tracking-[0.2em]">FORBES INDIA</span>
          <span className="text-xl font-serif tracking-[0.2em]">HINDUSTAN TIMES</span>
          <span className="text-xl font-serif tracking-[0.2em]">DAINIK JAGRAN</span>
        </div>
      </section>

      {/* Trust Counter */}
      <section className="bg-navy text-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
          <div className="space-y-4">
            <TrendingUp size={48} className="mx-auto text-gold opacity-50" />
            <h3 className="text-5xl font-serif">$500M+</h3>
            <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] font-bold">Gross Sales Volume</p>
          </div>
          <div className="space-y-4">
            <Award size={48} className="mx-auto text-gold opacity-50" />
            <h3 className="text-5xl font-serif">15+ Years</h3>
            <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] font-bold">Excellence in Service</p>
          </div>
          <div className="space-y-4">
            <Clock size={48} className="mx-auto text-gold opacity-50" />
            <h3 className="text-5xl font-serif">Premier</h3>
            <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] font-bold">Market Leadership</p>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section id="featured-listings" className="py-32 bg-[#0A192F]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-5xl">Featured <span className="italic">Listings</span></h2>
            </div>
            <Link to="/listings" className="text-xs uppercase tracking-widest gold-text border-b gold-border pb-1 hover:opacity-70 transition-opacity">
              View All Properties
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((property) => (
              <motion.div 
                key={property.id}
                whileHover={{ y: -10 }}
                className="listing-card group cursor-pointer rounded-xl overflow-hidden flex flex-col"
              >
                <div className="relative overflow-hidden aspect-video">
                  <img 
                    src={property.image} 
                    alt={property.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-[10px] text-white px-3 py-1 uppercase tracking-widest font-bold rounded-full">
                    Exclusive
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-serif font-medium">${property.price.toLocaleString()}</span>
                  </div>
                  <p className="text-white/50 text-sm truncate uppercase tracking-widest font-light">{property.address}</p>
                  <div className="flex gap-4 pt-4 text-[10px] text-white/40 uppercase tracking-widest font-bold">
                    <span>{property.beds} Bed</span>
                    <span>{property.baths} Bath</span>
                    <span>{property.sqft.toLocaleString()} SQFT</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual CTA */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="listing-card p-12 rounded-2xl group border-white/10">
            <h3 className="text-4xl mb-6 italic gold-text">Buying</h3>
            <p className="text-white/50 mb-10 leading-relaxed font-light">
              Explore our curated selection of exclusive off-market listings and the most prestigious residences in Miami.
            </p>
            <Link to="/listings" className="btn-outline w-full block text-center">Inquire as Buyer</Link>
          </div>
          <div className="listing-card p-12 rounded-2xl group border-gold/20 shadow-2xl shadow-gold/5">
            <h3 className="text-4xl mb-6 italic gold-text">Selling</h3>
            <p className="text-white/50 mb-10 leading-relaxed font-light">
              Leverage our global network and data-driven marketing strategies to secure the highest return.
            </p>
            <Link to="/sell" className="btn-primary w-full block text-center">Get Valuation</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
