import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Fuel, Gauge, Settings, Zap, X, Info, Circle } from 'lucide-react';

const Strategy = () => {
  const [selectedTyre, setSelectedTyre] = React.useState<any>(null);

  const tyres = [
    { 
      id: 'soft',
      color: "bg-red-600", 
      label: "Soft Tyre", 
      desc: "Maximum grip for qualifying and late-race charges.",
      detail: "Red-walled tyres provide the most mechanical grip, allowing the car to take corners much faster. However, the rubber is softer and degrades quickly, often lasting only 15-20 laps."
    },
    { 
      id: 'medium',
      color: "bg-yellow-400", 
      label: "Medium Tyre", 
      desc: "The go-to choice for the main stint of the race.",
      detail: "Yellow-walled tyres are the versatile 'jack-of-all-trades'. They offer decent speed while maintaining integrity for a significant portion of the race distance, typically 25-35 laps."
    },
    { 
      id: 'hard',
      color: "bg-white", 
      label: "Hard Tyre", 
      desc: "Slow but steady. Built for endurance and long stints.",
      detail: "White-walled tyres are made of the most durable compound. They are harder to warm up to the optimal temperature, but they provide consistent performance for up to 45-50 laps."
    }
  ];

  return (
    <section id="strategy" className="py-24 bg-f1-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            className="f1-thick-line mb-6 h-1 w-24 mx-auto" 
          />
          <h2 className="text-4xl md:text-5xl mb-4 font-black uppercase">THE <span className="text-f1-red">TYRES</span></h2>
          <p className="text-gray-500 text-xs font-black tracking-[0.4em] uppercase">Mechanical Grip Strategy</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {tyres.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedTyre(t)}
              className="f1-card p-10 group cursor-pointer hover:bg-f1-surface transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 text-gray-800 opacity-20 group-hover:text-f1-red group-hover:opacity-100 transition-all">
                <Info className="w-4 h-4" />
              </div>
              
              <div className={`w-20 h-20 rounded-full border-[10px] border-f1-dark shadow-2xl ${t.color} mb-8 group-hover:rotate-180 transition-transform duration-1000`} />
              
              <h3 className="text-xl font-black mb-4 tracking-tight uppercase">{t.label}</h3>
              <p className="text-gray-400 text-sm font-medium leading-relaxed uppercase tracking-tighter opacity-70 group-hover:opacity-100 transition-opacity">
                {t.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="f1-card p-12 border-l-4 border-l-f1-red max-w-4xl mx-auto relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-full bg-f1-red/5 skew-x-12 -mr-16 pointer-events-none" />
          
          <div className="relative z-10">
            <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter">Strategic Pitting</h3>
            <p className="text-gray-400 text-base leading-relaxed font-medium uppercase tracking-tight max-w-2xl opacity-80">
              Teams must use at least two different tyre compounds in a dry race. 
              The decision of when to switch is what wins or loses races. 
              Fresh rubber is faster, but the journey to the pits costs about 20-25 seconds.
            </p>
            
            <div className="mt-10 flex items-center gap-6">
              <div className="px-6 py-3 bg-f1-red/10 border border-f1-red/20 text-[10px] font-black text-f1-red uppercase tracking-widest rounded-none">
                DRS Overtaking Enabled
              </div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">
                Max Pit Lane Speed: 80KM/H
              </p>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedTyre && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTyre(null)}
              className="absolute inset-0 bg-f1-dark/95 backdrop-blur-xl" 
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-f1-dark border border-f1-border p-12 overflow-hidden"
            >
              <button 
                onClick={() => setSelectedTyre(null)}
                className="absolute top-6 right-6 p-2 text-gray-500 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className={`w-32 h-32 rounded-full border-[12px] border-f1-surface shadow-2xl ${selectedTyre.color} mb-12 flex items-center justify-center`}>
                  <div className="w-12 h-12 rounded-full border-4 border-f1-dark/20" />
                </div>
                
                <p className="text-[10px] text-f1-red font-black tracking-[0.4em] uppercase mb-2">Compound Specifications</p>
                <h3 className="text-4xl font-black mb-6 leading-none tracking-tighter">{selectedTyre.label}</h3>
                
                <div className="w-20 h-1.5 bg-f1-red mb-10" />
                
                <p className="text-gray-300 text-sm font-bold uppercase tracking-wide leading-relaxed mb-10">
                  {selectedTyre.detail}
                </p>

                <div className="grid grid-cols-2 gap-4 w-full mb-10">
                  <div className="bg-f1-surface p-4 border border-f1-border">
                    <p className="text-[9px] text-gray-500 uppercase font-black mb-1">Durability</p>
                    <p className="text-lg font-black">{selectedTyre.id === 'hard' ? 'MAX' : selectedTyre.id === 'medium' ? 'MID' : 'LOW'}</p>
                  </div>
                  <div className="bg-f1-surface p-4 border border-f1-border">
                    <p className="text-[9px] text-gray-500 uppercase font-black mb-1">Peak Speed</p>
                    <p className="text-lg font-black">{selectedTyre.id === 'soft' ? 'MAX' : selectedTyre.id === 'medium' ? 'MID' : 'LOW'}</p>
                  </div>
                </div>

                <button 
                  className="f1-button-primary w-full py-4 uppercase text-xs font-black tracking-widest"
                  onClick={() => setSelectedTyre(null)}
                >
                  Close Data Sheet
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Strategy;
