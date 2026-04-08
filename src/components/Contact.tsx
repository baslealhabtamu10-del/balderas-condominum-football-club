import { motion } from 'motion/react';
import { Phone, Mail, MessageCircle, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white text-balderas-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-balderas-red font-bold uppercase tracking-widest text-sm"
            >
              Get in Touch
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-display uppercase mt-4 mb-8"
            >
              Let's <span className="text-balderas-green italic">Connect</span>
            </motion.h2>
            
            <p className="text-lg text-gray-600 mb-12 leading-relaxed max-w-md">
              Have questions about recruitment, sponsorship, or upcoming matches? Our team is here to help. Reach out through any of these channels.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 bg-balderas-red/10 text-balderas-red rounded-xl flex items-center justify-center group-hover:bg-balderas-red group-hover:text-white transition-all">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Call Us</p>
                  <p className="text-xl font-bold">+251 911 234 567</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 bg-balderas-green/10 text-balderas-green rounded-xl flex items-center justify-center group-hover:bg-balderas-green group-hover:text-white transition-all">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Telegram</p>
                  <p className="text-xl font-bold">@BalderasFC_Official</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Email</p>
                  <p className="text-xl font-bold">hello@balderasfc.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="w-12 h-12 border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-balderas-red hover:border-balderas-red transition-all"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-gray-50 p-8 md:p-12 rounded-[2rem] border border-gray-100"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Your Name</label>
                <input 
                  type="text" 
                  placeholder="Abebe Bikila"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-balderas-dark focus:border-balderas-red outline-none transition-all"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                <input 
                  type="email" 
                  placeholder="abebe@example.com"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-balderas-dark focus:border-balderas-red outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Subject</label>
                <select className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-balderas-dark focus:border-balderas-red outline-none transition-all appearance-none">
                  <option>General Inquiry</option>
                  <option>Sponsorship</option>
                  <option>Media/Press</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Message</label>
                <textarea 
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-balderas-dark focus:border-balderas-red outline-none transition-all resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-balderas-dark text-white font-black uppercase tracking-[0.2em] py-4 rounded-xl hover:bg-balderas-red transition-colors shadow-lg"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
