import { motion } from 'motion/react';
import { Play, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2000&auto=format&fit=crop"
          alt="Football Stadium"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-balderas-dark via-balderas-dark/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-balderas-dark via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 rounded-full bg-balderas-red/20 border border-balderas-red/30 text-balderas-red text-xs font-bold uppercase tracking-[0.2em] mb-6">
              Est. 2024 • Community First
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl lg:text-9xl font-display uppercase leading-[0.85] tracking-tighter mb-8"
          >
            One Team.<br />
            One Dream.<br />
            <span className="text-balderas-red text-shadow-glow italic">Balderas.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed"
          >
            Representing unity, talent, and competitive spirit. Join the community-based football team that's redefining passion on the pitch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <motion.a
              href="#join"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-balderas-red text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest flex items-center gap-2 group shadow-2xl shadow-balderas-red/40"
            >
              Join the Team
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="#highlights"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-white/20 transition-colors"
            >
              <Play className="w-5 h-5 fill-current" />
              Watch Highlights
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 right-10 hidden lg:block">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="relative w-32 h-32"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full fill-white/10">
            <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
            <text className="text-[10px] uppercase tracking-[0.2em] font-bold">
              <textPath xlinkHref="#circlePath">
                Unity • Talent • Competitive Spirit • Balderas FC •
              </textPath>
            </text>
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
