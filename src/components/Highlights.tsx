import { motion } from 'motion/react';
import { Play, Camera, ArrowRight } from 'lucide-react';

const media = [
  {
    type: 'video',
    title: 'Final Match Highlights',
    thumbnail: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?q=80&w=800&auto=format&fit=crop',
    duration: '04:20'
  },
  {
    type: 'image',
    title: 'Training Session',
    thumbnail: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=800&auto=format&fit=crop'
  },
  {
    type: 'video',
    title: 'Top 10 Goals of the Season',
    thumbnail: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&auto=format&fit=crop',
    duration: '02:15'
  },
  {
    type: 'image',
    title: 'Community Event',
    thumbnail: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=800&auto=format&fit=crop'
  }
];

export default function Highlights() {
  return (
    <section id="highlights" className="py-24 bg-balderas-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-balderas-green font-bold uppercase tracking-widest text-sm"
            >
              Media Gallery
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-display uppercase mt-2"
            >
              The <span className="text-balderas-red italic">Action</span> Hub
            </motion.h2>
          </div>
          <motion.button
            whileHover={{ x: 5 }}
            className="flex items-center gap-2 text-white font-bold uppercase tracking-widest text-sm group"
          >
            See More Highlights
            <ArrowRight className="w-5 h-5 text-balderas-red group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {media.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30"
                >
                  {item.type === 'video' ? (
                    <Play className="w-6 h-6 text-white fill-current" />
                  ) : (
                    <Camera className="w-6 h-6 text-white" />
                  )}
                </motion.div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-bold uppercase tracking-tight text-lg">{item.title}</p>
                {item.duration && (
                  <span className="text-white/60 text-xs font-mono">{item.duration}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
