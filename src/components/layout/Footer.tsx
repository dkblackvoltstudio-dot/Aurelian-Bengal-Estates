import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="bg-navy text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 border-b border-white/5 pb-20">
        <div className="space-y-8">
          <span className="font-serif text-2xl tracking-[0.2em] uppercase font-bold block italic">
            AURELIAN <span className="gold-text not-italic font-light">BENGAL</span>
          </span>
          <p className="text-white/40 text-xs leading-relaxed font-light uppercase tracking-widest max-w-xs">
            West Bengal's strategic partner for high-yield asset acquisition and global distribution since 2011.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/30 hover:text-gold transition-all"><Instagram size={18} /></a>
            <a href="#" className="hover:text-gold transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-gold transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-8 gold-text uppercase tracking-widest text-xs italic font-bold">Residency Portals</h4>
          <ul className="flex flex-col gap-5 text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">
            <li><Link to="/listings" className="hover:text-white transition-colors">Global Portfolio</Link></li>
            <li><Link to="/sell" className="hover:text-white transition-colors">Asset Liquidation</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">Firm Profile</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-8 gold-text uppercase tracking-widest text-xs italic font-bold">HQ Terminal</h4>
          <ul className="flex flex-col gap-6 text-[10px] text-white/40 uppercase tracking-widest font-bold">
            <li className="flex items-start gap-4">
              <MapPin size={16} className="text-gold flex-shrink-0" />
              <span className="leading-relaxed">South City Tower Office<br />Kolkata, WB 700068</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone size={16} className="text-gold flex-shrink-0" />
              <span>+91 98300 00000</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail size={16} className="text-gold flex-shrink-0" />
              <span>concierge@aurelian.in</span>
            </li>
          </ul>
        </div>

        <div>
           <h4 className="font-serif text-lg mb-8 gold-text uppercase tracking-widest text-xs italic font-bold">Market Subscription</h4>
           <p className="text-[10px] text-white/30 uppercase tracking-widest leading-relaxed mb-6">Receive biometric market updates and archival listings in your inbox.</p>
           <form className="flex flex-col gap-3">
             <input 
               type="email" 
               placeholder="Digital Identity..." 
               className="bg-white/5 border border-white/10 px-4 py-3 w-full focus:outline-none focus:border-gold text-[10px] uppercase tracking-widest rounded-lg"
             />
             <button className="gold-bg px-4 py-3 text-navy font-bold uppercase text-[10px] tracking-widest rounded-lg transition-transform active:scale-95">Enroll Now</button>
           </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-white/20 text-[9px] tracking-[0.3em] uppercase font-bold">
          &copy; 2024 Aurelian Capital Partners. Strategic Development & Design.
        </p>
        <div className="flex items-center gap-6">
          <span className="text-[9px] uppercase tracking-widest text-white/20 font-bold">Equal Housing Opportunity</span>
          <div className="w-8 h-8 opacity-20 hover:opacity-50 transition-opacity">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Equal_housing_opportunity_logo.svg" alt="EHO Logo" className="w-full h-full invert" />
          </div>
        </div>
      </div>
    </footer>
  );
}
