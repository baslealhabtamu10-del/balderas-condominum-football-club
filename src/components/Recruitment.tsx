import { motion } from 'motion/react';
import { Send, AlertCircle } from 'lucide-react';

export default function Recruitment() {
  return (
    <section id="join" className="py-24 bg-balderas-green relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-balderas-red/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-balderas-dark font-black uppercase tracking-[0.3em] text-sm"
            >
              Recruitment 2026
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-display uppercase text-balderas-dark mt-4 mb-8 leading-[0.9]"
            >
              Be Part of Something <span className="text-white italic">Bigger.</span>
            </motion.h2>
            
            <div className="space-y-6 text-balderas-dark/80 max-w-md">
              <p className="text-xl font-medium leading-relaxed">
                We are looking for passionate, disciplined, and talented players to join our ranks. Whether you're a seasoned pro or a rising star, Balderas FC is your home.
              </p>
              
              <div className="flex items-start gap-4 bg-white/20 p-4 rounded-2xl border border-white/30 backdrop-blur-sm">
                <AlertCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold uppercase tracking-tight text-balderas-dark">Limited Squad Spots</p>
                  <p className="text-sm">Trials are held every Saturday morning at the Balderas Community Pitch.</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-balderas-dark p-8 md:p-12 rounded-[2rem] shadow-2xl relative"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-balderas-green outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Age</label>
                  <input 
                    type="number" 
                    placeholder="21"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-balderas-green outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Preferred Position</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-balderas-green outline-none transition-all appearance-none">
                    <option className="bg-balderas-dark">Forward</option>
                    <option className="bg-balderas-dark">Midfielder</option>
                    <option className="bg-balderas-dark">Defender</option>
                    <option className="bg-balderas-dark">Goalkeeper</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Experience (Years)</label>
                  <input 
                    type="number" 
                    placeholder="5"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-balderas-green outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Brief Football Bio</label>
                <textarea 
                  rows={3}
                  placeholder="Tell us about your playing style and previous clubs..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-balderas-green outline-none transition-all resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-balderas-green text-balderas-dark font-black uppercase tracking-[0.2em] py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-white transition-colors"
              >
                Apply to Join the Team
                <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
