import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Clock } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { name: 'Basics', href: '#basics' },
    { name: 'Weekend', href: '#weekend' },
    { name: 'Teams', href: '#teams' },
    { name: 'Races', href: '#races' },
    { name: 'Rules', href: '#rules' },
    { name: 'Strategy', href: '#strategy' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Brand Header Strip */}
      <div className="bg-f1-red h-1 w-full" />
      
      <div className="bg-f1-dark/95 backdrop-blur-md border-b border-f1-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* F1 Logo */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/3/33/F1.svg" 
                  alt="F1 Logo" 
                  className="h-6 md:h-8 transition-transform group-hover:scale-110 active:scale-95 duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="h-8 w-px bg-f1-border hidden md:block" />
              <div className="hidden md:flex items-center gap-2">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/en/thumb/4/4a/FIA_logo.svg/1200px-FIA_logo.svg.png" 
                  alt="FIA Logo" 
                  className="h-8 opacity-30 grayscale brightness-0 invert"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Navigation */}
            <div className="hidden lg:block">
              <div className="flex items-center space-x-8">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-gray-400 hover:text-white text-[10px] font-display font-bold transition-all uppercase tracking-[0.3em] relative group"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-f1-red transition-all group-hover:w-full" />
                  </a>
                ))}
              </div>
            </div>

            {/* Tag Heuer Timing */}
            <div className="hidden md:flex items-center gap-6 pl-8">
              <div className="flex flex-col items-end">
                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-[0.4em] leading-none mb-1">Official Timing</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono font-bold text-white tracking-tighter">
                    {time.toLocaleTimeString('en-GB', { hour12: false })}
                  </span>
                  <div className="w-6 h-6 border border-f1-red flex items-center justify-center">
                    <Clock className="w-3.5 h-3.5 text-f1-red" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start border-l border-f1-border pl-6">
                <img src="/logos/tag.png" alt="TAG HEUER" className="h-4 object-contain opacity-80" />
              </div>
            </div>

            <div className="lg:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2 hover:bg-f1-surface transition-colors">
                {isOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-f1-dark border-b border-f1-border overflow-hidden"
          >
            <div className="px-4 pt-4 pb-12 space-y-6">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white block text-2xl font-display font-black uppercase tracking-tighter border-l-4 border-transparent hover:border-f1-red pl-4 transition-all"
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-8 border-t border-f1-border">
                <div className="flex items-center gap-4 opacity-50">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/3/33/F1.svg" alt="F1" className="h-4 invert" referrerPolicy="no-referrer" />
                  <img src="https://upload.wikimedia.org/wikipedia/en/thumb/4/4a/FIA_logo.svg/1200px-FIA_logo.svg.png" alt="FIA" className="h-6 invert" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
