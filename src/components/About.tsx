import { motion } from 'motion/react';
import { Users, Target, Shield } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Unity",
      desc: "More than just teammates, we are a family representing our community."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Talent",
      desc: "Nurturing raw potential into professional excellence on and off the pitch."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Spirit",
      desc: "An unbreakable competitive drive that pushes us to never give up."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white text-balderas-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&auto=format&fit=crop"
                alt="Team Training"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative boxes */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-balderas-red -z-0 rounded-2xl" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-balderas-green -z-0 rounded-2xl" />
            
            <div className="absolute bottom-10 left-10 z-20 bg-white p-6 rounded-2xl shadow-xl max-w-[200px]">
              <p className="text-4xl font-display text-balderas-red">100%</p>
              <p className="text-sm font-bold uppercase tracking-tight text-gray-600">Community Driven</p>
            </div>
          </motion.div>

          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-balderas-red font-bold uppercase tracking-widest text-sm"
            >
              Our Story
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-display uppercase mt-4 mb-8 leading-tight"
            >
              Born in the Heart of <span className="text-balderas-green italic">Balderas</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-600 mb-10 leading-relaxed"
            >
              Balderas Condominium Football Players started as a small group of passionate youth with a shared dream. Today, we stand as a symbol of unity and competitive excellence in our community. Our mission is to provide a platform for local talent to shine while fostering discipline, teamwork, and pride.
            </motion.p>

            <div className="space-y-8">
              {values.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-balderas-red/10 text-balderas-red rounded-xl flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold uppercase tracking-tight">{item.title}</h4>
                    <p className="text-gray-500">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
