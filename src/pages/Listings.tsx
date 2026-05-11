import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROPERTIES } from '../constants';
import { Heart, Grid, SlidersHorizontal, MapPin } from 'lucide-react';
import { Loader } from '../components/ui/Loader';

export default function Listings() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [filterPrice, setFilterPrice] = useState<number>(0);
  const [filterType, setFilterType] = useState<string>('All');
  const [isLoading, setIsLoading] = useState(false);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const [filteredProperties, setFilteredProperties] = useState(PROPERTIES);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      const filtered = PROPERTIES.filter(p => {
        const matchesPrice = filterPrice === 0 || p.price <= filterPrice;
        const matchesType = filterType === 'All' || p.type === filterType;
        return matchesPrice && matchesType;
      });
      setFilteredProperties(filtered);
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [filterPrice, filterType]);

  return (
    <div id="listings-page" className="pt-32 pb-24 bg-navy">
      <div className="max-w-7xl mx-auto px-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-5xl mb-2 italic">Available <span className="gold-text">Residences</span></h1>
            <p className="text-white/40 font-light tracking-widest uppercase text-xs">Showing {filteredProperties.length} exclusive properties in West Bengal</p>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filter */}
          <aside className="w-full lg:w-80 space-y-12">
            <div className="listing-card p-8 rounded-2xl border-white/10">
              <h3 className="flex items-center gap-2 font-serif text-xl mb-8 gold-text uppercase tracking-widest">
                <SlidersHorizontal size={18} /> Filters
              </h3>
              
              <div className="space-y-8">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-4 block">Property Type</label>
                  <div className="flex flex-col gap-4">
                    {['All', 'Luxury', 'Suburban', 'Commercial'].map(type => (
                      <label key={type} className="flex items-center gap-3 cursor-pointer group">
                        <input 
                          type="radio" 
                          name="type" 
                          checked={filterType === type}
                          onChange={() => setFilterType(type)}
                          className="accent-gold w-4 h-4" 
                        />
                        <span className={`text-xs tracking-widest uppercase group-hover:text-gold transition-colors ${filterType === type ? 'text-white font-bold' : 'text-white/40'}`}>{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-4 block">Max Price</label>
                  <input 
                    type="range" 
                    min="2000000" 
                    max="20000000" 
                    step="100000"
                    value={filterPrice || 20000000}
                    onChange={(e) => setFilterPrice(Number(e.target.value))}
                    className="w-full h-1 bg-white/10 appearance-none rounded-full accent-gold cursor-pointer"
                  />
                  <div className="flex justify-between mt-2 text-[10px] text-white/30 font-mono">
                    <span>₹20L</span>
                    <span className="font-bold text-gold">
                      {filterPrice === 0 ? 'All' : (filterPrice >= 10000000 ? `₹${(filterPrice / 10000000).toFixed(1)}Cr` : `₹${(filterPrice / 100000).toFixed(0)}L`)}
                    </span>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/5">
                  <button className="w-full btn-outline !py-3 !text-[10px]" onClick={() => { setFilterPrice(0); setFilterType('All'); }}>Reset All</button>
                </div>
              </div>
            </div>

            <div className="listing-card p-8 rounded-2xl border-gold/10 bg-gold/5">
              <h4 className="font-serif text-lg mb-4 italic gold-text">Market Insights</h4>
              <p className="text-xs text-white/60 leading-relaxed font-light mb-6">
                "Branded residences in Brickell are commanding a 25% premium over non-branded assets this quarter."
              </p>
              <button className="text-gold text-[10px] font-bold uppercase tracking-widest hover:underline">Download Intelligence Report</button>
            </div>
          </aside>

          {/* Main Grid */}
          <main className="flex-1 relative min-h-[400px]">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div 
                  key="loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-navy/50 z-10"
                >
                  <Loader size="lg" className="mb-4" />
                  <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold">Retrieving Assets</p>
                </motion.div>
              ) : (
                <motion.div 
                  key="grid"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                  {filteredProperties.length > 0 ? filteredProperties.map((property) => (
                    <div key={property.id} className="listing-card group relative rounded-2xl overflow-hidden flex flex-col">
                      <div className="relative overflow-hidden aspect-[4/3]">
                        <img 
                          src={property.image} 
                          alt={property.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <button 
                          onClick={() => toggleFavorite(property.id)}
                          className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-gold transition-all"
                        >
                          <Heart 
                            size={18} 
                            className={favorites.includes(property.id) ? 'fill-red-500 text-red-500' : 'text-white'} 
                          />
                        </button>
                      </div>
                      <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                        <div className="space-y-2">
                           <div className="flex justify-between items-start">
                             <h3 className="text-xl font-medium">{property.title}</h3>
                             <span className="text-lg font-serif font-bold gold-text">₹{(property.price >= 10000000) ? (property.price / 10000000).toFixed(1) + ' Cr' : (property.price / 100000).toFixed(0) + ' L'}</span>
                           </div>
                           <p className="text-white/40 text-xs flex items-center gap-2 uppercase tracking-widest">
                              <MapPin size={12} className="text-gold" /> {property.address}
                           </p>
                        </div>
                        <div className="flex gap-6 pt-6 border-t border-white/5 text-[10px] font-bold tracking-widest text-white/30 uppercase">
                          <span>{property.beds} Bed</span>
                          <span>{property.baths} Bath</span>
                          <span>{property.sqft.toLocaleString()} SQFT</span>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <div className="col-span-full py-32 text-center text-white/20 border-2 border-dashed border-white/5 bg-white/2 rounded-2xl">
                      <p className="font-serif text-xl mb-2">No matching assets found.</p>
                      <p className="text-xs uppercase tracking-widest">Adjust your filters or contact our concierge.</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
