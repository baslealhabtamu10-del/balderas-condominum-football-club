import { motion } from 'motion/react';
import { Trophy, Users, Heart, ArrowRight } from 'lucide-react';

const events = [
  {
    title: "Summer Youth Cup",
    date: "July 12-15",
    desc: "A tournament for the next generation of Balderas stars.",
    icon: <Trophy className="w-6 h-6" />,
    color: "bg-balderas-red"
  },
  {
    title: "Community Clean-up",
    date: "May 20",
    desc: "Giving back to the neighborhood that supports us.",
    icon: <Heart className="w-6 h-6" />,
    color: "bg-balderas-green"
  },
  {
    title: "Open Training Day",
    date: "Every Saturday",
    desc: "Come watch the team train and meet the players.",
    icon: <Users className="w-6 h-6" />,
    color: "bg-blue-500"
  }
];

export default function Community() {
  return (
    <section className="py-24 bg-balderas-dark relative overflow-hidden">
      <div className="bg-grid-pattern absolute inset-0 opacity-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-balderas-red font-bold uppercase tracking-widest text-sm"
          >
            Beyond the Pitch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display uppercase mt-4"
          >
            Community & <span className="italic text-balderas-green">Events</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 p-8 rounded-[2rem] flex flex-col justify-between group hover:border-white/20 transition-all"
            >
              <div>
                <div className={`${event.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg`}>
                  {event.icon}
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{event.date}</span>
                <h3 className="text-2xl font-bold uppercase tracking-tight text-white mt-2 mb-4">{event.title}</h3>
                <p className="text-gray-400 leading-relaxed">{event.desc}</p>
              </div>
              
              <motion.button
                whileHover={{ x: 5 }}
                className="mt-8 flex items-center gap-2 text-white font-bold uppercase tracking-widest text-xs group-hover:text-balderas-red transition-colors"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/10 backdrop-blur-md text-white px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-balderas-green hover:text-balderas-dark transition-all"
          >
            Join Our Events
          </motion.button>
        </div>
      </div>
    </section>
  );
}
