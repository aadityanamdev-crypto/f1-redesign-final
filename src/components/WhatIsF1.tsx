import { motion } from 'motion/react';
import { Cpu, Users, Globe, Zap } from 'lucide-react';

const WhatIsF1 = () => {
  const basics = [
    {
      icon: Zap,
      title: "Fast Cars",
      desc: "F1 is a car racing sport with the fastest cars in the world."
    },
    {
      icon: Users,
      title: "The Drivers",
      desc: "The best drivers in the world race against each other on special tracks."
    },
    {
      icon: Globe,
      title: "Global Tour",
      desc: "They travel to different countries every few weeks to race."
    }
  ];

  return (
    <section id="basics" className="py-24 bg-f1-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-f1-border to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            className="f1-thick-line mb-6 h-1 w-16 mx-auto" 
          />
          <h2 className="text-4xl md:text-6xl mb-4 italic font-black tracking-tighter uppercase">THE <span className="text-f1-red underline">BASICS</span></h2>
          <p className="text-gray-500 text-xs font-black tracking-[0.5em] uppercase">Phase 01: Understanding the sport</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {basics.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="f1-card p-10 group hover:border-f1-red transition-all duration-500 bg-f1-surface/10 border-f1-border/50"
            >
              <div className="w-12 h-12 border border-f1-border flex items-center justify-center mb-8 group-hover:bg-f1-red group-hover:border-f1-red transition-all duration-500">
                <item.icon className="w-5 h-5 text-f1-red group-hover:text-white" />
              </div>
              <h3 className="text-2xl mb-4 italic font-black group-hover:text-f1-red transition-colors">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-medium uppercase tracking-tight opacity-80">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatIsF1;
