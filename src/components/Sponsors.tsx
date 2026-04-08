import { motion } from 'motion/react';
import { Handshake } from 'lucide-react';

const sponsors = [
  { name: 'Global Sports', logo: 'https://api.dicebear.com/7.x/initials/svg?seed=GS&backgroundColor=ef4444' },
  { name: 'Unity Bank', logo: 'https://api.dicebear.com/7.x/initials/svg?seed=UB&backgroundColor=22c55e' },
  { name: 'Prime Energy', logo: 'https://api.dicebear.com/7.x/initials/svg?seed=PE&backgroundColor=0a0a0a' },
  { name: 'Metro Health', logo: 'https://api.dicebear.com/7.x/initials/svg?seed=MH&backgroundColor=3b82f6' },
];

export default function Sponsors() {
  return (
    <section className="py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-balderas-red/10 text-balderas-red rounded-full mb-6"
          >
            <Handshake className="w-8 h-8" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display uppercase text-balderas-dark mb-4">Our Partners</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            We are proud to be supported by organizations that believe in community growth and the power of sports.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center">
          {sponsors.map((sponsor, i) => (
            <motion.div
              key={sponsor.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-32 h-32 md:w-40 md:h-40 bg-gray-50 rounded-3xl flex items-center justify-center p-8 grayscale group-hover:grayscale-0 transition-all duration-500 border border-transparent group-hover:border-gray-200 group-hover:shadow-xl">
                <img src={sponsor.logo} alt={sponsor.name} className="w-full h-full object-contain" />
              </div>
              <span className="text-sm font-bold uppercase tracking-widest text-gray-400 group-hover:text-balderas-dark transition-colors">
                {sponsor.name}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 bg-balderas-dark rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-display uppercase text-white mb-2">Become a Sponsor</h3>
            <p className="text-gray-400 max-w-md">Join our mission and gain visibility within our vibrant community of players and fans.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-balderas-red text-white px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-white hover:text-balderas-dark transition-all shadow-xl shadow-balderas-red/20"
          >
            Partner With Us
          </motion.button>
        </div>
      </div>
    </section>
  );
}
