import { motion } from 'motion/react';
import { Flag, RotateCw, Trophy } from 'lucide-react';

const RaceBasics = () => {
  const steps = [
    {
      icon: Flag,
      title: "The Start",
      desc: "All cars start together when the 5 red lights go out."
    },
    {
      icon: RotateCw,
      title: "The Laps",
      desc: "Cars drive around the track many times (called laps)."
    },
    {
      icon: Trophy,
      title: "The Finish",
      desc: "Whoever crosses the finish line first after all laps wins!"
    }
  ];

  return (
    <section className="py-20 bg-f1-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 italic">HOW A <span className="text-f1-red">RACE</span> WORKS</h2>
          <p className="text-gray-400 text-lg font-light">Simple steps to follow the action.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-f1-border -translate-y-1/2 z-0" />
          
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-f1-dark border-2 border-f1-red flex items-center justify-center mb-6">
                <step.icon className="w-8 h-8 text-f1-red" />
              </div>
              <h3 className="text-xl font-bold mb-2 italic">{step.title}</h3>
              <p className="text-gray-400 text-sm max-w-[200px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RaceBasics;
