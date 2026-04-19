import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RACES } from '../constants/f1Data';
import { Race } from '../types';
import { MapPin, Navigation, X, Info, Flag } from 'lucide-react';

const RaceCalendar = () => {
  const [selectedRace, setSelectedRace] = React.useState<Race | null>(null);
  const [showAll, setShowAll] = React.useState(false);
  const displayedRaces = showAll ? RACES : RACES.slice(0, 4);

  return (
    <section id="races" className="py-20 bg-f1-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="f1-thick-line mb-6 w-24 mx-auto" />
          <h2 className="text-4xl md:text-5xl mb-4 italic">WHERE THEY <span className="text-f1-red">RACE</span></h2>
          <p className="text-gray-400 text-lg font-light">Races happen in different countries around the world.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {displayedRaces.map((race, i) => (
            <motion.div
              key={race.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="f1-card p-4 cursor-pointer hover:border-f1-red transition-all"
              onClick={() => setSelectedRace(race)}
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-2xl">{race.flag}</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{race.country}</span>
              </div>
              <h3 className="text-lg font-bold italic mb-2">{race.name}</h3>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Click for info</p>
            </motion.div>
          ))}
        </div>

        {!showAll && (
          <div className="mt-12 text-center">
            <button 
              onClick={() => setShowAll(true)}
              className="f1-button-outline py-3 px-8 text-sm"
            >
              View All
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedRace && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRace(null)}
              className="absolute inset-0 bg-f1-dark/95 backdrop-blur-sm" 
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-f1-dark border border-f1-border p-8"
            >
              <button 
                onClick={() => setSelectedRace(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center">
                <span className="text-6xl block mb-4">{selectedRace.flag}</span>
                <h2 className="text-3xl font-display font-black italic mb-2">{selectedRace.name}</h2>
                <p className="text-f1-red text-xs font-bold uppercase tracking-[0.4em] mb-6">{selectedRace.country}</p>
                <p className="text-gray-400 text-sm font-light leading-relaxed mb-8">
                  {selectedRace.info}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-f1-surface p-4 border border-f1-border">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Laps</p>
                    <p className="text-xl font-bold">{selectedRace.lapCount}</p>
                  </div>
                  <div className="bg-f1-surface p-4 border border-f1-border">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Type</p>
                    <p className="text-xl font-bold">Circuit</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default RaceCalendar;
