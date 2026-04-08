import { Trophy, Instagram, Twitter, Facebook, ArrowUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-balderas-dark pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-balderas-red p-1.5 rounded-lg">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <span className="font-display text-2xl tracking-tighter uppercase italic text-white">
                Balderas<span className="text-balderas-red">FC</span>
              </span>
            </div>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Representing the heart and soul of Balderas Condominium. Unity, talent, and competitive spirit in every match.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-balderas-red transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Team', 'Matches', 'Join', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-gray-500 hover:text-balderas-red transition-colors uppercase text-xs font-bold tracking-widest">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-8">Resources</h4>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service', 'Sponsorship Deck', 'Media Kit'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-white transition-colors uppercase text-xs font-bold tracking-widest">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-8">Newsletter</h4>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-4">Stay updated with match results</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm outline-none focus:border-balderas-red w-full"
              />
              <button className="bg-balderas-red text-white p-2 rounded-lg hover:bg-red-600 transition-colors">
                <Trophy className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.2em]">
            © 2026 Balderas Condominium Football Players. All Rights Reserved.
          </p>
          
          <motion.button
            whileHover={{ y: -5 }}
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors uppercase text-[10px] font-black tracking-[0.2em]"
          >
            Back to Top
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
