import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, ArrowRight, RotateCcw, CheckCircle2, XCircle, X } from 'lucide-react';
import { QUIZ } from '../constants/f1Data';
import { QuizQuestion } from '../types';

interface QuizProps {
  isOpen: boolean;
  onClose: () => void;
}

const Quiz: React.FC<QuizProps> = ({ isOpen, onClose }) => {
  const [questions, setQuestions] = React.useState<QuizQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const [showScore, setShowScore] = React.useState(false);
  const [selectedAnswer, setSelectedAnswer] = React.useState<number | null>(null);
  const [isCorrect, setIsCorrect] = React.useState<boolean | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      const shuffled = [...QUIZ].sort(() => 0.5 - Math.random());
      setQuestions(shuffled.slice(0, 10));
      setCurrentQuestion(0);
      setScore(0);
      setShowScore(false);
      setSelectedAnswer(null);
      setIsCorrect(null);
    }
  }, [isOpen]);

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null || questions.length === 0) return;
    
    setSelectedAnswer(index);
    const correct = index === questions[currentQuestion].correctAnswer;
    setIsCorrect(correct);
    
    if (correct) setScore(score + 1);

    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowScore(true);
      }
    }, 3000);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  const getRank = (score: number) => {
    if (score < 4) return { rank: "Rookie", desc: "Back to the simulator!", color: "text-gray-400" };
    if (score < 7) return { rank: "Reserve Driver", desc: "Getting closer to a seat!", color: "text-green-400" };
    if (score < 9) return { rank: "Pro Racer", desc: "Podium finisher pace!", color: "text-f1-red" };
    return { rank: "World Champion", desc: "Legendary status attained!", color: "text-yellow-400" };
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-f1-dark/95 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-3xl bg-f1-surface border border-f1-border p-8 md:p-12 overflow-hidden"
          >
            {/* Technical Grid Overlay */}
            <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative z-10">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl mb-4">The <span className="text-f1-red">Rookie</span> Challenge</h2>
                <p className="text-gray-400 text-sm">Think you're ready for the paddock? Take the rookie challenge.</p>
              </div>

              <div className="relative">
                <AnimatePresence mode="wait">
                  {questions.length === 0 ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-20"
                    >
                      <div className="w-8 h-8 border-2 border-f1-red border-t-transparent animate-spin rounded-full mb-4" />
                      <p className="text-gray-500 text-xs font-black uppercase tracking-widest">Loading Analytics...</p>
                    </motion.div>
                  ) : !showScore ? (
                    <motion.div
                      key={currentQuestion}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-end">
                          <div>
                            <span className="text-[10px] text-f1-red font-bold uppercase tracking-[0.3em]">Sector {currentQuestion + 1}</span>
                            <h4 className="text-xs font-black uppercase tracking-widest text-gray-500">Live Data Feed</h4>
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{Math.round(((currentQuestion) / questions.length) * 100)}% Complete</span>
                        </div>
                        <div className="w-full h-1 bg-f1-border overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
                            className="h-full bg-f1-red"
                          />
                        </div>
                      </div>

                      <h3 className="text-xl md:text-2xl font-display font-bold leading-tight">
                        {questions[currentQuestion].question}
                      </h3>

                      <div className="grid gap-3">
                        {questions[currentQuestion].options.map((option, i) => (
                          <button
                            key={i}
                            onClick={() => handleAnswer(i)}
                            disabled={selectedAnswer !== null}
                            className={`w-full p-5 text-left border transition-all flex items-center justify-between group
                              ${selectedAnswer === i 
                                ? (isCorrect ? 'border-green-500 bg-green-500/10' : 'border-f1-red bg-f1-red/10') 
                                : 'border-f1-border bg-f1-dark hover:border-f1-red'}`}
                          >
                            <span className={`text-sm font-medium ${selectedAnswer === i ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                              {option}
                            </span>
                            {selectedAnswer === i && (
                              isCorrect ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <XCircle className="w-5 h-5 text-f1-red" />
                            )}
                          </button>
                        ))}
                      </div>

                      <AnimatePresence>
                        {selectedAnswer !== null && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-6 border-l-4 ${isCorrect ? 'bg-green-500/5 border-green-500' : 'bg-f1-red/5 border-f1-red'}`}
                          >
                            <div className="flex items-center gap-3 mb-2">
                              {isCorrect ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <XCircle className="w-4 h-4 text-f1-red" />}
                              <p className="text-xs font-black uppercase tracking-widest text-gray-500">
                                {isCorrect ? 'Excellence' : 'Analysis'}
                              </p>
                            </div>
                            <p className="text-sm font-medium text-gray-300">
                              {questions[currentQuestion].explanation}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8"
                    >
                      <div className="w-24 h-24 border border-f1-border flex items-center justify-center mx-auto mb-8 relative">
                        <Trophy className="w-12 h-12 text-f1-red" />
                        <motion.div 
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.5 }}
                          className="absolute -top-2 -right-2 w-8 h-8 bg-f1-red rounded-full flex items-center justify-center border-4 border-f1-surface"
                        >
                          <span className="text-white text-[10px] font-black">!</span>
                        </motion.div>
                      </div>

                      <div className="mb-10">
                        <p className="text-xs font-black uppercase tracking-[0.4em] text-f1-red mb-2">FIA Performance Review</p>
                        <h3 className="text-4xl font-display font-bold mb-4">DRIVE RANK: <span className={getRank(score).color}>{getRank(score).rank}</span></h3>
                        <p className="text-gray-400 font-medium">{getRank(score).desc}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-12 max-w-md mx-auto">
                        <div className="p-6 bg-f1-dark border border-f1-border">
                          <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Score</p>
                          <p className="text-2xl font-black">{score}/{questions.length}</p>
                        </div>
                        <div className="p-6 bg-f1-dark border border-f1-border">
                          <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Accuracy</p>
                          <p className="text-2xl font-black">{Math.round((score / questions.length) * 100)}%</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button onClick={resetQuiz} className="f1-button-primary flex items-center justify-center gap-3 py-5 px-10">
                          <RotateCcw className="w-4 h-4" /> Restart Session
                        </button>
                        <button onClick={onClose} className="f1-button-outline flex items-center justify-center gap-3 py-5 px-10">
                          Exit Paddock <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Quiz;
