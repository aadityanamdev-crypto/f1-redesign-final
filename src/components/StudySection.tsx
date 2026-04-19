import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Zap, Target, Shield, Gauge, GitBranch, Book, ArrowRight, X, Info, Disc } from 'lucide-react';

const STUDY_DATA = {
  basics: [
    {
      id: "obj",
      icon: Target,
      title: "The Objective",
      desc: "Formula 1 is the pinnacle of motorsport. 10 teams, each with 2 drivers, race around the world.",
      detail: "The sport is governed by the FIA. Each team (Constructors) designs and builds their own car. Drivers compete for the World Drivers' Championship, while teams compete for the World Constructors' Championship. Points are awarded to the top 10 finishers in every race: 25-18-15-12-10-8-6-4-2-1."
    },
    {
      id: "wknd",
      icon: Zap,
      title: "The Weekend",
      desc: "A standard weekend is 3 days. Practice, Qualifying, and the Grand Prix Race.",
      detail: "Friday is for Practice (FP1 & FP2) to test setups. Saturday morning is FP3, followed by Qualifying which is split into Q1, Q2, and Q3. The slowest 5 cars are knocked out in Q1 and Q2. The final Q3 decides the top 10. Sunday is the main event: a race of approximately 305km (usually 50-70 laps)."
    },
    {
      id: "rules",
      icon: Shield,
      title: "Strict Rules",
      desc: "Cars must follow specific safety and design rules, known as Technical Regulations.",
      detail: "Every car is inspected (scrutineering) to ensure it's legal. Drivers must also follow the Sporting Regulations—this includes track limits (staying within white lines) and safe overtaking. Breaking these results in 'Time Penalties' added to the driver's total race time."
    },
    {
      id: "points",
      icon: Target,
      title: "Points System",
      desc: "How points are distributed among the top finishers.",
      detail: "The winner gets 25, 2nd gets 18, 3rd gets 15. Then 12, 10, 8, 6, 4, 2, 1 for the rest of the top 10. There's also 1 extra point for the fastest lap, but only if that driver finishes in the top 10!"
    },
    {
      id: "grid",
      icon: Zap,
      title: "The Grid",
      desc: "How the cars line up at the start of the race.",
      detail: "The grid is arranged based on Qualifying results. The fastest is in 'Pole Position' at the front. Cars line up in two rows, staggered. A 'Grid Penalty' (often for engine changes) can move a driver further back than where they qualified."
    },
    {
      id: "flags_intro",
      icon: Shield,
      title: "Flag System",
      desc: "The visual language used by marshals to talk to drivers.",
      detail: "Yellow means danger, Red means session stop, Blue means let a faster car pass. Marshals stand around the track waving these to ensure safety and fairness without needing radio contact."
    }
  ],
  intermediate: [
    {
      id: "aero",
      icon: Gauge,
      title: "Aerodynamics",
      desc: "Air is used to push the car down (Downforce) and reduce resistance (Drag).",
      detail: "Wings and the car's floor create a vacuum that 'sucks' the car to the ground, allowing cornering speeds far beyond normal cars. DRS (Drag Reduction System) is a flap on the rear wing that opens on straights to increase top speed by reducing wind resistance, but it's only allowed if you are within 1 second of the car ahead."
    },
    {
      id: "strat",
      icon: GitBranch,
      title: "Strategy",
      desc: "Winning isn't just about speed; it's about timing your tyre changes (Pit Stops).",
      detail: "F1 has three dry tyre types: Soft (fast but weak), Medium (balanced), and Hard (slow but strong). In a dry race, you MUST use at least two different types. 'Undercutting' is when you pit early to gain time on fresh tyres while your rival is still on old ones. 'Overcutting' is the opposite—staying out longer to gain speed at the end."
    },
    {
      id: "energy",
      icon: Book,
      title: "Energy Systems",
      desc: "F1 cars are Hybrids. They use 1.6L V6 engines combined with advanced electric power.",
      detail: "The 'Power Unit' has two recovery systems: the MGU-K (recovers energy from braking) and the MGU-H (recovers energy from heat). This energy is stored in a battery and used to provide an extra 160hp for about 33 seconds per lap, making these the most efficient engines in the world."
    },
    {
      id: "tires_temp",
      icon: Gauge,
      title: "Tyre Temp",
      desc: "Managing the heat of the rubber is critical for grip.",
      detail: "Tyres only work well in a specific 'window' (about 100°C). If they are too cold, there's no grip. If they overheat, the rubber melts (blistering). Drivers weave on track to build heat before the start or after a safety car."
    },
    {
      id: "telemetry_intel",
      icon: GitBranch,
      title: "Telemetry",
      desc: "The massive stream of data from car to the pit wall.",
      detail: "Engineers see thousands of data points every second—engine temp, tyre pressure, even the driver's heart rate. This allows them to tell the driver to change settings on their steering wheel to optimize performance or fix issues."
    },
    {
      id: "fuel_intel",
      icon: Book,
      title: "Fuel Flow",
      desc: "Managing the energy source throughout the race distance.",
      detail: "Refuelling is banned during F1 races. Cars start with about 110kg of fuel and must make it to the end. Drivers often have to 'lift and coast' (taking their foot off the gas before braking) to save fuel if they've been racing too hard."
    }
  ]
};

const StudySection = ({ onStartQuiz }: { onStartQuiz: () => void }) => {
  const [activeTab, setActiveTab] = React.useState<'basics' | 'intermediate'>('basics');
  const [selectedTopic, setSelectedTopic] = React.useState<any>(null);
  const [isTyreRolling, setIsTyreRolling] = React.useState(false);
  
  // Track which indices of STUDY_DATA are currently shown
  const [shownIndices, setShownIndices] = React.useState<{basics: number[], intermediate: number[]}>({
    basics: [0, 1, 2],
    intermediate: [0, 1, 2]
  });

  const handleMarkAsDone = (topicId: string) => {
    const currentPool = STUDY_DATA[activeTab];
    const currentShown = shownIndices[activeTab];
    
    // Find a new index that isn't currently shown
    const availableIndices = currentPool
      .map((_, i) => i)
      .filter(i => !currentShown.includes(i));

    if (availableIndices.length === 0) {
      return;
    }

    // Trigger tyre rolling animation
    setIsTyreRolling(true);

    const nextIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    const doneItemIndex = currentPool.findIndex(item => item.id === topicId);
    
    // Delay topic switch to match tyre crossing animation
    setTimeout(() => {
      setShownIndices(prev => ({
        ...prev,
        [activeTab]: prev[activeTab].map(idx => idx === doneItemIndex ? nextIndex : idx)
      }));
      setIsTyreRolling(false);
    }, 800);
    
    setSelectedTopic(null);
  };

  const currentTopics = shownIndices[activeTab].map(idx => STUDY_DATA[activeTab][idx]);

  return (
    <section id="study" className="py-24 bg-f1-dark relative border-y border-f1-border overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-f1-red/5 to-transparent pointer-events-none" />
      
      {/* Tyre Rolling Overlay */}
      <AnimatePresence>
        {isTyreRolling && (
          <motion.div 
            initial={{ x: '-20%', opacity: 0 }}
            animate={{ x: '120%', opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="fixed inset-0 z-[110] flex items-center pointer-events-none"
          >
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.3, ease: "linear" }}
              className="relative"
            >
              <Disc className="w-48 h-48 text-f1-red opacity-100 drop-shadow-[0_0_50px_rgba(255,24,1,0.6)]" strokeWidth={1} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-f1-dark rounded-full border-8 border-f1-border" />
              </div>
            </motion.div>
            <div className="h-4 w-[600px] bg-gradient-to-l from-f1-red/80 to-transparent blur-3xl -ml-24" />
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 64 }}
              className="f1-thick-line mb-6 h-1 w-16" 
            />
            <h2 className="text-4xl md:text-6xl mb-4 italic font-black uppercase tracking-tighter">DRIVER <span className="text-f1-red">BRIEFING</span></h2>
            <p className="text-gray-500 text-xs font-black tracking-[0.4em] uppercase">Knowledge Hub: Study the sport before the quiz</p>
          </div>

          <div className="flex bg-f1-surface p-1 border border-f1-border">
            <button 
              onClick={() => setActiveTab('basics')}
              className={`px-8 py-3 text-xs font-black uppercase tracking-widest transition-all ${
                activeTab === 'basics' ? 'bg-f1-red text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              Basics
            </button>
            <button 
              onClick={() => setActiveTab('intermediate')}
              className={`px-8 py-3 text-xs font-black uppercase tracking-widest transition-all ${
                activeTab === 'intermediate' ? 'bg-f1-red text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              Intermediate
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {currentTopics.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="f1-card p-10 group relative overflow-hidden flex flex-col h-full cursor-pointer hover:bg-f1-surface transition-all"
                onClick={() => setSelectedTopic(item)}
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                  <item.icon className="w-24 h-24" />
                </div>
                
                <div className="w-12 h-12 border border-f1-border flex items-center justify-center mb-8 bg-f1-dark/50 group-hover:bg-f1-red group-hover:border-f1-red transition-all duration-500">
                  <item.icon className="w-5 h-5 text-f1-red group-hover:text-white" />
                </div>
                
                <h3 className="text-2xl mb-4 italic font-black uppercase tracking-tight group-hover:text-f1-red transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed font-medium uppercase tracking-tight opacity-80 grow">
                  {item.desc}
                </p>

                <div className="mt-8 pt-6 border-t border-f1-border/50 flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Intel Document</span>
                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMarkAsDone(item.id);
                    }}
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-f1-red hover:text-white transition-colors"
                  >
                    Mark Done
                    <div className="w-1.5 h-1.5 bg-f1-red rounded-full" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-16 p-10 bg-f1-surface border-l-4 border-f1-red flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:rotate-12 transition-transform duration-1000">
            <BookOpen className="w-32 h-32" />
          </div>
          <div className="flex items-center gap-8 relative z-10">
            <div className="w-16 h-16 bg-f1-red/10 flex items-center justify-center border border-f1-red/20">
              <BookOpen className="w-8 h-8 text-f1-red" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.4em] text-f1-red mb-2">Study Session Progress</p>
              <h4 className="text-xl font-black italic uppercase tracking-tighter">Briefing complete? Check the summary below.</h4>
            </div>
          </div>
          <div className="h-10 w-px bg-f1-border hidden md:block" />
          <p className="text-gray-500 text-xs font-black uppercase tracking-widest max-w-[200px] text-right">
            Continue to clear the Rookie Challenge.
          </p>
        </motion.div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedTopic && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTopic(null)}
              className="absolute inset-0 bg-f1-dark/95 backdrop-blur-xl" 
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-xl bg-f1-surface border border-f1-border p-10 md:p-12 overflow-hidden"
            >
              {/* Grid Background Effect */}
              <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" 
                   style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

              <button 
                onClick={() => setSelectedTopic(null)}
                className="absolute top-6 right-6 p-2 text-gray-500 hover:text-white transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-f1-red/10 flex items-center justify-center border border-f1-red/20">
                    <selectedTopic.icon className="w-6 h-6 text-f1-red" />
                  </div>
                  <div>
                    <p className="text-[10px] text-f1-red font-black tracking-[0.4em] uppercase mb-1">Technical Document</p>
                    <h3 className="text-3xl font-black italic uppercase tracking-tighter">{selectedTopic.title}</h3>
                  </div>
                </div>

                <div className="w-full h-px bg-f1-border mb-10" />

                <div className="space-y-6">
                  <p className="text-white text-lg font-bold italic uppercase tracking-tight leading-snug">
                    "{selectedTopic.desc}"
                  </p>
                  
                  <div className="p-6 bg-f1-dark/50 border border-f1-border">
                    <p className="text-gray-400 text-sm font-medium leading-relaxed uppercase tracking-tight">
                      {selectedTopic.detail}
                    </p>
                  </div>
                </div>

                <div className="mt-10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-f1-red rounded-full" />
                    <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Confidential Intel</span>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => handleMarkAsDone(selectedTopic.id)}
                      className="text-xs font-black uppercase tracking-widest py-3 px-8 bg-f1-red text-white hover:bg-white hover:text-f1-red transition-all"
                    >
                      Mark as Done
                    </button>
                    <button 
                      onClick={() => setSelectedTopic(null)}
                      className="text-xs font-black uppercase tracking-widest py-3 px-8 border border-white/10 hover:bg-white/5 transition-all"
                    >
                      Acknowledge
                    </button>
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

export default StudySection;
