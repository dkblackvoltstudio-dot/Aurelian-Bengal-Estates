import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { Loader } from '../components/ui/Loader';

export default function AboutContact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
       setIsSubmitting(false);
       setIsSubmitted(true);
    }, 2000);
  };

  return (
    <div id="about-contact-page" className="pt-32 bg-navy">
      {/* About Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center border-b border-white/5">
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <span className="text-gold uppercase tracking-widest text-[10px] font-bold mb-4 block">Our Legacy</span>
          <h1 className="text-6xl font-serif mb-8 italic">Curators of <span className="gold-text not-italic uppercase tracking-tighter">Bengal.</span></h1>
          <p className="text-lg text-white/50 leading-relaxed mb-8 font-light max-w-xl">
            Established in 2011, Aurelian has navigated the complex evolution of the West Bengal real estate landscape with surgical precision, specializing in assets that represent more than just ownership—they represent a legacy.
          </p>
          <p className="text-white/40 leading-relaxed font-light">
            Our boutique operations center on absolute discretion and the pursuit of architectural excellence. We operate as a private family office for real estate, ensuring every acquisition is a strategic triumph.
          </p>
        </motion.div>
        
        <div className="relative group">
           <div className="absolute -inset-4 bg-gold/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10" />
           <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" className="w-full h-[600px] object-cover rounded-2xl grayscale contrast-125" alt="Luxury Office" />
           <div className="absolute -bottom-10 -left-10 listing-card p-12 rounded-2xl shadow-2xl hidden md:block border-white/10">
              <span className="text-5xl font-serif gold-text block mb-2 italic">2,500+</span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-white/30">Strategic Liquations</span>
           </div>
        </div>
      </section>


      {/* Contact Section */}
      <section className="py-32 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24">
         <div>
            <h2 className="text-5xl mb-10 leading-tight italic">Initiate Your <br/><span className="gold-text not-italic uppercase tracking-tighter">Consultation</span></h2>
            <p className="text-white/40 mb-16 font-light text-lg">Our partners are available for private consultations regarding asset acquisition, portfolio liquidation, or strategic market positioning.</p>
            
            <div className="space-y-12">
               <div className="flex items-start gap-8 group">
                  <div className="w-14 h-14 bg-white/5 border border-white/10 text-gold flex items-center justify-center shrink-0 rounded-xl group-hover:bg-gold group-hover:text-navy transition-all">
                     <Mail size={24} />
                  </div>
                  <div>
                     <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold block mb-2">Communication Vault</span>
                     <span className="text-white font-serif text-2xl italic hover:text-gold transition-colors cursor-pointer">intelligence@aurelian.in</span>
                  </div>
               </div>
               <div className="flex items-start gap-8 group">
                  <div className="w-14 h-14 bg-white/5 border border-white/10 text-gold flex items-center justify-center shrink-0 rounded-xl group-hover:bg-gold group-hover:text-navy transition-all">
                     <Phone size={24} />
                  </div>
                  <div>
                     <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold block mb-2">Direct Terminal</span>
                     <span className="text-white font-serif text-2xl italic hover:text-gold transition-colors cursor-pointer">+91 98300 00000</span>
                  </div>
               </div>
               <div className="flex items-start gap-8 group">
                  <div className="w-14 h-14 bg-white/5 border border-white/10 text-gold flex items-center justify-center shrink-0 rounded-xl group-hover:bg-gold group-hover:text-navy transition-all">
                     <MapPin size={24} />
                  </div>
                  <div>
                     <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold block mb-2">Private Office</span>
                     <span className="text-white font-serif text-2xl italic hover:text-gold transition-colors cursor-pointer">South City, Kolkata, WB</span>
                  </div>
               </div>
            </div>
         </div>

         <div className="listing-card p-12 rounded-3xl border-white/10 bg-white/2 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl -z-10" />
            <h3 className="text-3xl mb-10 italic">Inquiry Dossier</h3>
            <form className="space-y-10" onSubmit={handleSubmit}>
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-6"
                >
                  <CheckCircle2 size={56} className="text-gold mx-auto" strokeWidth={1} />
                  <p className="font-serif text-2xl italic">Transmission Locked</p>
                  <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] font-bold leading-relaxed px-4">
                    Your inquiry has been encrypted and sent to our principal partners.<br />A dossier regarding your request will be prepared.
                  </p>
                  <button 
                    type="button" 
                    onClick={() => setIsSubmitted(false)}
                    className="text-gold text-[10px] font-bold uppercase tracking-widest mt-6 hover:underline"
                  >
                    Start New Briefing
                  </button>
                </motion.div>
              ) : (
                <>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-white/30 block font-bold mb-3">Strategic Intent</label>
                    <select 
                      disabled={isSubmitting}
                      className="bg-transparent w-full text-white/80 focus:outline-none appearance-none border-b border-white/10 pb-4 text-sm tracking-wider cursor-pointer disabled:opacity-50"
                    >
                        <option className="bg-navy">Acquisition Portfolio</option>
                        <option className="bg-navy">Asset Liquidation</option>
                        <option className="bg-navy">Private Leasing</option>
                        <option className="bg-navy">Strategic Investment</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-white/30 block font-bold mb-3">Principal Identity</label>
                        <input 
                          type="text" 
                          required
                          disabled={isSubmitting}
                          placeholder="Anirban Mukherjee" 
                          className="bg-transparent w-full text-white focus:outline-none border-b border-white/10 pb-4 placeholder:text-white/10 disabled:opacity-50" 
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-white/30 block font-bold mb-3">Comm Channel</label>
                        <input 
                          type="email" 
                          required
                          disabled={isSubmitting}
                          placeholder="mukherjee@aurelian.in" 
                          className="bg-transparent w-full text-white focus:outline-none border-b border-white/10 pb-4 placeholder:text-white/10 disabled:opacity-50" 
                        />
                      </div>
                  </div>
                  <div>
                      <label className="text-[10px] uppercase tracking-widest text-white/30 block font-bold mb-3">Nuance & Context</label>
                      <textarea 
                        rows={4} 
                        disabled={isSubmitting}
                        placeholder="Describe the architectural requirements or investment parameters..." 
                        className="bg-transparent w-full text-white focus:outline-none border-b border-white/10 pb-4 placeholder:text-white/10 resize-none font-light italic disabled:opacity-50" 
                      />
                  </div>
                  <button 
                    disabled={isSubmitting}
                    className="w-full btn-gold !py-5 flex items-center justify-center gap-4 shadow-2xl shadow-gold/10 group disabled:opacity-70"
                  >
                      {isSubmitting ? (
                        <>
                          <Loader size="sm" color="navy" />
                          <span className="uppercase tracking-widest font-bold text-[10px]">Processing Intelligence...</span>
                        </>
                      ) : (
                        <>
                          Submit Intelligence <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </>
                      )}
                  </button>
                </>
              )}
            </form>
         </div>
      </section>
    </div>
  );
}
