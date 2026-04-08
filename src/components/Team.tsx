import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const players = [
  {
    name: "Abebe Bikila",
    position: "Forward",
    number: "10",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=400&auto=format&fit=crop",
    stats: { goals: 12, assists: 5, apps: 15 },
    isCaptain: true
  },
  {
    name: "Samuel Eto'o",
    position: "Midfielder",
    number: "8",
    image: "https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=400&auto=format&fit=crop",
    stats: { goals: 4, assists: 10, apps: 14 },
    isTopPlayer: true
  },
  {
    name: "Dawit Yohannes",
    position: "Defender",
    number: "4",
    image: "https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=400&auto=format&fit=crop",
    stats: { goals: 1, assists: 2, apps: 16 }
  },
  {
    name: "Yonas Kassa",
    position: "Goalkeeper",
    number: "1",
    image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=400&auto=format&fit=crop",
    stats: { cleansheets: 7, saves: 45, apps: 16 }
  }
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-balderas-dark relative overflow-hidden">
      <div className="bg-grid-pattern absolute inset-0 opacity-20" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-balderas-red font-bold uppercase tracking-widest text-sm"
            >
              The Squad
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-display uppercase mt-2"
            >
              Meet the <span className="italic">Warriors</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-400 max-w-md"
          >
            A blend of experienced veterans and rising stars, all committed to the Balderas legacy.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {players.map((player, i) => (
            <motion.div
              key={player.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-balderas-red/50 transition-all duration-500"
            >
              {/* Player Image */}
              <div className="aspect-[3/4] overflow-hidden relative">
                <img
                  src={player.image}
                  alt={player.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-balderas-dark via-transparent to-transparent opacity-80" />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {player.isCaptain && (
                    <span className="bg-balderas-red text-white text-[10px] font-black uppercase px-2 py-1 rounded flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" /> Captain
                    </span>
                  )}
                  {player.isTopPlayer && (
                    <span className="bg-balderas-green text-white text-[10px] font-black uppercase px-2 py-1 rounded">
                      Top Player
                    </span>
                  )}
                </div>
                
                <div className="absolute top-4 right-4">
                  <span className="text-5xl font-display text-white/20 group-hover:text-balderas-red/40 transition-colors">
                    #{player.number}
                  </span>
                </div>
              </div>

              {/* Player Info */}
              <div className="p-6">
                <h3 className="text-2xl font-outfit font-bold uppercase tracking-tight">{player.name}</h3>
                <p className="text-balderas-red font-bold uppercase text-xs tracking-widest mt-1">{player.position}</p>
                
                {/* Stats Overlay on Hover */}
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 opacity-60 group-hover:opacity-100 transition-opacity">
                  {Object.entries(player.stats).map(([key, val]) => (
                    <div key={key} className="text-center">
                      <p className="text-lg font-display text-white">{val}</p>
                      <p className="text-[10px] uppercase text-gray-500 font-bold">{key}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-white/60 hover:text-white font-bold uppercase tracking-widest text-sm border-b border-white/20 hover:border-balderas-red transition-all pb-1"
          >
            View Full Squad
          </motion.button>
        </div>
      </div>
    </section>
  );
}
