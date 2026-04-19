import { motion } from 'motion/react';
import { ChevronDown, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-f1-dark">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=1920" 
          alt="F1 Racetrack" 
          className="w-full h-full object-cover opacity-10 grayscale scale-110 blur-[2px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-f1-dark/40 via-f1-dark/80 to-f1-dark" />
      </div>

      {/* Floating Dynamic Elements */}
      <motion.div 
        animate={{ y: [0, -40, 0], opacity: [0.05, 0.1, 0.05] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 text-[20rem] font-black italic select-none pointer-events-none text-white/5 leading-none"
      >
        01
      </motion.div>
      <motion.div 
        animate={{ y: [0, 40, 0], opacity: [0.05, 0.1, 0.05] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-10 text-[20rem] font-black italic select-none pointer-events-none text-f1-red/5 leading-none"
      >
        44
      </motion.div>

      {/* Technical Grid Overlay */}
      <div className="absolute inset-0 z-10 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="relative z-20 text-center px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-4 px-4 py-2 bg-f1-red/10 border border-f1-red/30 mb-8 rounded-full">
            <span className="w-2 h-2 bg-f1-red rounded-full animate-ping" />
            <span className="text-[10px] font-display font-black text-f1-red uppercase tracking-[0.5em]">SYSTEM STATUS: READY</span>
          </div>

          <h1 className="text-[10vw] md:text-[8vw] font-display font-black leading-[0.8] mb-8 italic tracking-tighter">
            <span className="block text-gray-400 opacity-50 text-[0.4em] tracking-[0.2em] not-italic mb-4 font-normal">SIMPLIFYING THE PINNACLE OF SPEED</span>
            <span className="block text-f1-red uppercase">Formula One</span>
            <span className="block text-white uppercase">Made Easy</span>
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => document.getElementById('basics')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-5 bg-f1-red text-white font-black italic text-sm uppercase tracking-widest hover:bg-red-700 transition-all active:scale-95 flex items-center gap-4"
            >
              Start Experience
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => document.getElementById('guide')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-5 border border-white/10 text-white font-black italic text-sm uppercase tracking-widest hover:bg-white/5 transition-all text-xs"
            >
              Skip to Summary
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
      >
        <span className="text-[9px] uppercase tracking-[0.6em] text-gray-500 font-bold">Initiate Sequence</span>
        <ChevronDown className="text-f1-red w-5 h-5" />
      </motion.div>
    </section>
  );
};

export default Hero;
