import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Shield, Target, Camera, Video, MonitorPlay, CheckCircle2 } from 'lucide-react';
import { Loader } from '../components/ui/Loader';

export default function Seller() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  return (
    <div id="seller-page" className="pt-32 bg-navy">
      {/* Hero / Valuation Section */}
      <section className="py-24 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4 block">Strategic Launch</span>
            <h1 className="text-6xl md:text-7xl font-serif mb-8 leading-tight italic gold-text">Sell With <span className="text-white not-italic">Intent.</span></h1>
            <p className="text-lg text-white/50 font-light leading-relaxed mb-10 max-w-xl">
              Our boutique distribution network and proprietary market intelligence ensure your asset in West Bengal is positioned for maximum global visibility and value realization.
            </p>
            <div className="flex flex-col sm:flex-row gap-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold bg-gold/5">
                  <Shield size={20} />
                </div>
                <span className="text-[10px] tracking-widest uppercase font-bold text-white/40">Protected Transactions</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold bg-gold/5">
                  <Target size={20} />
                </div>
                <span className="text-[10px] tracking-widest uppercase font-bold text-white/40">Hyper-Targeting</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="listing-card p-12 rounded-2xl shadow-2xl relative border-white/10"
          >
            <div className="absolute -top-4 right-8 gold-bg px-6 py-2 text-navy text-[10px] font-bold uppercase tracking-widest rounded-full">
              Intelligence Tool
            </div>
            <h2 className="text-white text-3xl mb-8 italic">Calculate Your Asset Value</h2>
            <form className="space-y-8" onSubmit={handleSubmit}>
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <CheckCircle2 size={48} className="text-gold mx-auto" />
                  <p className="text-white font-serif text-xl">Dossier Received</p>
                  <p className="text-white/40 text-xs uppercase tracking-widest leading-relaxed">
                    Our analysts are synthesizing your data.<br />Expect the intelligence report via terminal within 24 hours.
                  </p>
                  <button 
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="text-gold text-[10px] font-bold uppercase tracking-widest mt-8 hover:underline"
                  >
                    New Valuation Request
                  </button>
                </motion.div>
              ) : (
                <>
                  <div className="relative">
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold mb-2">Primary Address</label>
                    <input 
                      type="text" 
                      required
                      disabled={isSubmitting}
                      placeholder="Kolkata, Durgapur or nearby..."
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold text-white placeholder:text-white/10 transition-colors disabled:opacity-50"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold mb-2">Communication</label>
                      <input 
                        type="email" 
                        required
                        disabled={isSubmitting}
                        placeholder="email@address.com" 
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold text-white placeholder:text-white/10 disabled:opacity-50" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold mb-2">Registry</label>
                      <input 
                        type="tel" 
                        required
                        disabled={isSubmitting}
                        placeholder="+91 (00000) 00000" 
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold text-white placeholder:text-white/10 disabled:opacity-50" 
                      />
                    </div>
                  </div>
                  <button 
                    disabled={isSubmitting}
                    className="w-full btn-gold !py-4 shadow-xl shadow-gold/10 flex items-center justify-center gap-3 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader size="sm" color="navy" />
                        <span>Processing Intelligence...</span>
                      </>
                    ) : (
                      'Inquire Valuation'
                    )}
                  </button>
                </>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center mb-24">
          <h2 className="text-5xl mb-6">Mastering the <span className="italic gold-text">Transition</span></h2>
          <p className="text-white/40 max-w-2xl mx-auto uppercase tracking-widest text-xs font-bold">A tripartite framework for premium liquidation</p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {[
            { step: '01', title: 'Data Valuation', desc: 'Synthesizing global trends and localized demand to establish optimal market positioning.' },
            { step: '02', title: 'Visual Narrative', desc: 'Bespoke cinema, staging, and storytelling that transforms space into an aspirational identity.' },
            { step: '03', title: 'Curated Close', desc: 'Precision negotiation protocols designed to protect equity and ensure transactional flow.' }
          ].map((item, i) => (
            <div key={i} className="listing-card p-10 group rounded-2xl border-white/10">
              <span className="text-5xl font-serif text-white/5 group-hover:text-gold/20 transition-colors duration-500 block mb-6">{item.step}</span>
              <h3 className="text-2xl mb-4 gold-text">{item.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Marketing Highlights */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-24 items-center">
          <div className="flex-1 space-y-16">
            <div>
              <h2 className="text-5xl mb-6 leading-tight italic">Immersive Asset <br/><span className="gold-text not-italic uppercase tracking-tighter">Presentation</span></h2>
              <p className="text-white/40 leading-relaxed font-light text-lg">We create an emotional bridge between the residence and the global investor through high-fidelity visual documentation.</p>
            </div>

            <div className="space-y-10">
              {[
                { icon: <MonitorPlay size={20} />, title: 'Motion Cinema', text: '4K cinematic narratives that capture the cadence of the high-end residential lifestyle.' },
                { icon: <Camera size={20} />, title: 'Orthomosaic Aerials', text: 'Mapping the estate from above to provide full contextual awareness for international buyers.' },
                { icon: <Video size={20} />, title: '3D Spatial Mapping', text: 'Advanced digital twins allowing remote inspection of architectural nuances 24/7.' }
              ].map((feature, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="gold-text flex-shrink-0 pt-1">{feature.icon}</div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-[10px] text-white/60 mb-2">{feature.title}</h4>
                    <p className="text-sm text-white/40 font-light">{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex-1 grid grid-cols-2 gap-6 relative">
             <div className="absolute -inset-4 bg-gold/5 blur-3xl rounded-full -z-10" />
             <div className="space-y-6">
                <img src="https://images.unsplash.com/photo-1628592102751-ba83b0314276?auto=format&fit=crop&q=80&w=600" className="w-full h-80 object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700" alt="Marketing 1" />
                <img src="https://images.unsplash.com/photo-1512633017083-67231aba710d?auto=format&fit=crop&q=80&w=600" className="w-full h-48 object-cover rounded-xl" alt="Marketing 2" />
             </div>
             <div className="space-y-6 pt-12">
                <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=600" className="w-full h-48 object-cover rounded-xl" alt="Marketing 3" />
                <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=600" className="w-full h-80 object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700" alt="Marketing 4" />
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
