import { motion } from 'motion/react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

const matches = [
  {
    type: 'Upcoming',
    opponent: 'Addis United',
    date: 'April 15, 2026',
    time: '16:00',
    venue: 'Balderas Stadium',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=Addis'
  },
  {
    type: 'Result',
    opponent: 'Lideta Warriors',
    date: 'April 02, 2026',
    score: '3 - 1',
    result: 'W',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=Lideta'
  },
  {
    type: 'Result',
    opponent: 'Bole City',
    date: 'March 28, 2026',
    score: '1 - 1',
    result: 'D',
    logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=Bole'
  }
];

export default function Fixtures() {
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hours: 12,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="matches" className="py-24 bg-balderas-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Next Match Countdown */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 bg-balderas-red p-8 rounded-3xl text-white flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80">Next Match</span>
              <h3 className="text-4xl font-display uppercase mt-2 mb-8">The Big Showdown</h3>
              
              <div className="flex items-center justify-between mb-12">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-2">
                    <img src="https://api.dicebear.com/7.x/identicon/svg?seed=Balderas" alt="Balderas" className="w-12 h-12" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest">Balderas</p>
                </div>
                <span className="text-4xl font-display italic opacity-40">VS</span>
                <div className="text-center">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-2">
                    <img src={matches[0].logo} alt="Opponent" className="w-12 h-12" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest">{matches[0].opponent}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {Object.entries(timeLeft).map(([unit, val]) => (
                <div key={unit} className="bg-white/10 rounded-xl p-3 text-center">
                  <p className="text-2xl font-display">{val.toString().padStart(2, '0')}</p>
                  <p className="text-[8px] uppercase font-black opacity-60">{unit}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Fixtures & Results List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-display uppercase">Fixtures & Results</h3>
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-balderas-red" />
                <span className="w-3 h-3 rounded-full bg-balderas-green" />
                <span className="w-3 h-3 rounded-full bg-white/20" />
              </div>
            </div>

            {matches.map((match, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-6 w-full md:w-auto">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <img src={match.logo} alt="Logo" className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-balderas-red uppercase tracking-widest">{match.type}</p>
                    <h4 className="text-xl font-bold uppercase tracking-tight">vs {match.opponent}</h4>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-8 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {match.date}
                  </div>
                  {match.venue && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {match.venue}
                    </div>
                  )}
                  {match.time && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {match.time}
                    </div>
                  )}
                </div>

                <div className="w-full md:w-auto text-center md:text-right">
                  {match.score ? (
                    <div className="flex items-center justify-center md:justify-end gap-4">
                      <span className="text-3xl font-display text-white">{match.score}</span>
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${
                        match.result === 'W' ? 'bg-balderas-green text-white' : 'bg-white/20 text-white'
                      }`}>
                        {match.result === 'W' ? 'Victory' : 'Draw'}
                      </span>
                    </div>
                  ) : (
                    <button className="bg-white text-balderas-dark px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-balderas-red hover:text-white transition-all">
                      Get Tickets
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
