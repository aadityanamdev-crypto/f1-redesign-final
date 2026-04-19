import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flag, X, Info } from 'lucide-react';
import { FLAGS } from '../constants/f1Data';
import { Flag as FlagType } from '../types';

const RulesFlags = () => {
  const [selectedFlag, setSelectedFlag] = React.useState<FlagType | null>(null);

  const flagColorMap: { [key: string]: string } = {
    yellow: "bg-yellow-400",
    red: "bg-red-600",
    blue: "bg-blue-500",
    green: "bg-green-500",
    checkered: "bg-white"
  };

  return (
    <section id="rules" className="py-24 bg-f1-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            className="f1-thick-line mb-6 h-1 w-24 mx-auto" 
          />
          <h2 className="text-4xl md:text-5xl mb-4 italic font-black uppercase">THE <span className="text-f1-red">FLAGS</span></h2>
          <p className="text-gray-500 text-xs font-black tracking-[0.4em] uppercase">Visual Language of the Paddock</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {FLAGS.map((bit, i) => (
            <motion.div
              key={bit.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedFlag(bit)}
              className="f1-card p-8 group cursor-pointer hover:bg-f1-surface transition-all duration-300 relative overflow-hidden"
            >
              <div className={`w-12 h-16 ${flagColorMap[bit.id]} mb-6 shadow-xl border border-white/10 group-hover:scale-110 transition-transform duration-500`} />
              <h4 className="text-sm font-black uppercase mb-3 italic tracking-tight">{bit.name}</h4>
              <p className="text-[10px] text-f1-red font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Click for Intel
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedFlag && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFlag(null)}
              className="absolute inset-0 bg-f1-dark/95 backdrop-blur-xl" 
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-f1-dark border border-f1-border p-10 md:p-12 overflow-hidden"
            >
              <button 
                onClick={() => setSelectedFlag(null)}
                className="absolute top-6 right-6 p-2 text-gray-500 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className={`w-20 h-28 ${flagColorMap[selectedFlag.id]} mb-10 border border-white/20 shadow-2xl shadow-f1-red/10`} />
                
                <p className="text-[10px] text-f1-red font-black tracking-[0.4em] uppercase mb-2">Race Control Protocol</p>
                <h3 className="text-3xl md:text-4xl font-black italic mb-6 leading-none tracking-tighter">{selectedFlag.name}</h3>
                
                <div className="w-16 h-1 bg-f1-red mb-8" />
                
                <p className="text-sm font-bold text-white uppercase italic mb-8 tracking-wide">
                  "{selectedFlag.meaning}"
                </p>
                
                <p className="text-gray-400 text-sm font-medium leading-relaxed tracking-tight max-w-sm mb-10 opacity-80 uppercase">
                  {selectedFlag.detail}
                </p>

                <button 
                  className="f1-button-primary w-full max-w-xs py-4 uppercase text-xs font-black tracking-widest"
                  onClick={() => setSelectedFlag(null)}
                >
                  Terminate Protocol
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default RulesFlags;
