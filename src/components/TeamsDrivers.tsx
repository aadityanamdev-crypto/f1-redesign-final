import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TEAMS } from '../constants/f1Data';
import { Team } from '../types';
import { X, ChevronRight, Zap, Trophy, Gauge } from 'lucide-react';

const TeamsDrivers = () => {
  const [showAll, setShowAll] = React.useState(false);
  const [selectedTeam, setSelectedTeam] = React.useState<Team | null>(null);
  const displayedTeams = showAll ? TEAMS : TEAMS.slice(0, 4);

  return (
    <section id="teams" className="py-24 bg-f1-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            className="f1-thick-line mb-6 h-1 w-24 mx-auto" 
          />
          <h2 className="text-4xl md:text-5xl mb-4 font-black">TEAMS & <span className="text-f1-red">DRIVERS</span></h2>
          <p className="text-gray-400 text-lg font-light tracking-wide uppercase text-xs">The world's elite constructors.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedTeams.map((team, i) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedTeam(team)}
              className="f1-card p-8 group cursor-pointer relative overflow-hidden flex flex-col h-full hover:bg-f1-surface transition-all duration-300 border-l-2"
              style={{ borderLeftColor: team.color }}
            >
              <div className="flex justify-between items-start mb-10">
                <img 
                  src={team.logo} 
                  alt={team.name} 
                  className={`h-8 object-contain opacity-60 group-hover:opacity-100 transition-opacity ${team.id === 'alpine' ? 'brightness-0 invert' : ''}`} 
                  referrerPolicy="no-referrer" 
                />
                <ChevronRight className="w-4 h-4 text-gray-700 group-hover:text-f1-red transition-colors" />
              </div>
              
              <h3 className="text-lg font-bold mb-6 tracking-tight">{team.name}</h3>
              
              <div className="mt-auto space-y-3">
                {team.drivers.map(driver => (
                  <div key={driver.id} className="text-sm flex justify-between items-center">
                    <span className="text-gray-500 font-medium group-hover:text-gray-300 transition-colors">{driver.name}</span>
                    <span className="text-[10px] font-mono font-black text-f1-red px-2 py-0.5 border border-f1-red/20">#{driver.number}</span>
                  </div>
                ))}
              </div>
              
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-f1-red group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {!showAll && (
          <div className="mt-16 text-center">
            <button 
              onClick={() => setShowAll(true)}
              className="f1-button-outline py-4 px-12 text-xs uppercase tracking-[0.3em] font-black"
            >
              Discover the Grid
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedTeam && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTeam(null)}
              className="absolute inset-0 bg-f1-dark/95 backdrop-blur-xl" 
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-4xl bg-f1-dark border border-f1-border overflow-hidden"
            >
              <button 
                onClick={() => setSelectedTeam(null)}
                className="absolute top-6 right-6 z-10 p-2 text-gray-500 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="p-10 md:p-16 flex flex-col justify-center">
                  <img src={selectedTeam.logo} alt={selectedTeam.name} className={`h-12 w-fit mb-8 opacity-90 ${selectedTeam.id === 'alpine' ? 'brightness-0 invert' : ''}`} referrerPolicy="no-referrer" />
                  <h2 className="text-4xl md:text-5xl font-black mb-4 leading-none tracking-tighter">{selectedTeam.name}</h2>
                  <div className="w-20 h-1.5 bg-f1-red mb-10" />
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <Zap className="w-5 h-5 text-f1-red" strokeWidth={3} />
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Engine Supplier</p>
                        <p className="text-xl font-bold">{selectedTeam.engine}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Trophy className="w-5 h-5 text-f1-red" strokeWidth={3} />
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Top Speed</p>
                        <p className="text-xl font-bold">350+ km/h</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-f1-surface/30 p-10 md:p-16 border-l border-f1-border">
                  <h3 className="text-[10px] text-gray-500 uppercase tracking-widest font-black mb-10">Drivers</h3>
                  <div className="space-y-12">
                    {selectedTeam.drivers.map(driver => (
                      <div key={driver.id} className="flex justify-between items-end border-b border-f1-border pb-6 last:border-0">
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-tighter mb-1">{driver.country}</p>
                          <p className="text-2xl font-black italic">{driver.name}</p>
                        </div>
                        <span className="text-4xl font-mono font-black text-f1-red/20 italic select-none">#{driver.number}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button 
                    className="w-full mt-12 f1-button-primary py-4 uppercase text-xs font-black tracking-widest"
                    onClick={() => setSelectedTeam(null)}
                  >
                    Return to Grid
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TeamsDrivers;
