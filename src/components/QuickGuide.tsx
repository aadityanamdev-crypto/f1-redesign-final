import { BookOpen, Info, ChevronRight } from 'lucide-react';

interface QuickGuideProps {
  onStartQuiz: () => void;
}

const QuickGuide: React.FC<QuickGuideProps> = ({ onStartQuiz }) => {
  const summary = [
    { title: "The Weekend", items: ["Practice (Testing)", "Qualifying (Speed Test)", "The Race (The Main Event)"] },
    { title: "The Rules", items: ["Stay on track", "Follow the flags", "Safety first"] },
    { title: "The Tyres", items: ["Soft (Fast)", "Medium (Balanced)", "Hard (Long-lasting)"] }
  ];

  return (
    <section id="guide" className="py-20 bg-f1-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="f1-card p-10 border-t-4 border-t-f1-red">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl mb-4 italic">QUICK <span className="text-f1-red">SUMMARY</span></h2>
            <p className="text-gray-400 text-lg font-light">Everything we learned in one place.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {summary.map((s, i) => (
              <div key={i} className="space-y-4">
                <h3 className="text-f1-red text-xs font-bold uppercase tracking-widest">{s.title}</h3>
                <ul className="space-y-2">
                  {s.items.map((item, idx) => (
                    <li key={idx} className="text-gray-300 text-sm flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-f1-red rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center pt-8 border-t border-f1-border">
            <p className="text-xl italic font-bold mb-6">Ready to test your knowledge?</p>
            <button 
              className="f1-button-primary py-4 px-12" 
              onClick={onStartQuiz}
            >
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickGuide;
