import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, Flag, Trophy, Zap, X, Info, Star } from 'lucide-react';

const RaceFormat = () => {
  const sessions = [
    {
      step: "01",
      day: "Friday",
      title: "Practice",
      desc: "Drivers drive around to learn the track and test their cars."
    },
    {
      step: "02",
      day: "Saturday",
      title: "Qualifying",
      desc: "A fast lap to decide who starts at the front of the race."
    },
    {
      step: "03",
      day: "Sunday",
      title: "The Race",
      desc: "The main event where drivers race to win the trophy."
    }
  ];

  return (
    <section id="weekend" className="py-20 bg-f1-dark relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="f1-thick-line mb-6 w-24 mx-auto" />
          <h2 className="text-4xl md:text-5xl mb-4 italic">THE <span className="text-f1-red">WEEKEND</span></h2>
          <p className="text-gray-400 text-lg font-light">What happens from Friday to Sunday.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          {sessions.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="f1-card p-8 flex-1 border-l-4 border-l-f1-red"
            >
              <div className="text-f1-red font-display font-black text-sm mb-2 uppercase tracking-widest">{s.day}</div>
              <h3 className="text-2xl italic mb-4">{s.title}</h3>
              <p className="text-gray-400 text-sm font-light">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RaceFormat;
