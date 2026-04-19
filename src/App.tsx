/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatIsF1 from './components/WhatIsF1';
import RaceBasics from './components/RaceBasics';
import RaceFormat from './components/RaceFormat';
import TeamsDrivers from './components/TeamsDrivers';
import RaceCalendar from './components/RaceCalendar';
import RulesFlags from './components/RulesFlags';
import Strategy from './components/Strategy';
import StudySection from './components/StudySection';
import QuickGuide from './components/QuickGuide';
import Quiz from './components/Quiz';
import Footer from './components/Footer';

export default function App() {
  const [isQuizOpen, setIsQuizOpen] = React.useState(false);

  return (
    <div className="min-h-screen selection:bg-f1-red selection:text-white bg-f1-dark">
      <Navbar />
      
      <main>
        {/* Step 1: Start Screen */}
        <Hero />
        
        <div className="space-y-0">
          {/* Step 2: What is F1 */}
          <WhatIsF1 />

          {/* Step 3: What happens in a race */}
          <RaceBasics />
          
          {/* Step 4: Race Weekend */}
          <RaceFormat />
          
          {/* Step 5: Teams & Drivers */}
          <TeamsDrivers />
          
          {/* Step 6: Tracks / Races */}
          <RaceCalendar />
          
          {/* Step 7: Rules */}
          <RulesFlags />
          
          {/* Step 8 & 9: Tyres & Simple Strategy */}
          <Strategy />
          
          {/* Step 10: Study Section */}
          <StudySection onStartQuiz={() => setIsQuizOpen(true)} />
          
          {/* Step 11: Quick Summary */}
          <QuickGuide onStartQuiz={() => setIsQuizOpen(true)} />
        </div>
      </main>

      {/* Step 12: Quiz */}
      <Quiz isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />
      <Footer />
    </div>
  );
}
