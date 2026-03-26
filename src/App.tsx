/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-[#C0C0C0] font-mono flex flex-col relative overflow-hidden">
      {/* CRT Overlays */}
      <div className="scanlines" />
      <div className="noise" />

      {/* Header */}
      <header className="w-full max-w-4xl mx-auto p-6 flex items-center justify-between relative z-10">
        <div className="absolute bottom-0 left-0 w-full h-1 rainbow-bg" />
        <div className="flex items-center gap-4">
          <span className="text-4xl text-[#FFD700] animate-pulse rainbow-hue">{"//"}</span>
          <h1 className="glitch text-4xl md:text-5xl font-black tracking-widest uppercase rainbow-hue" data-text="WOMAN BIT A MAN">
            WOMAN BIT A MAN
          </h1>
        </div>
        
        <div className="bg-black border-2 border-[#C0C0C0] rainbow-hue px-4 py-2 flex items-center">
          <span className="text-[#FFD700] text-xl font-bold uppercase tracking-widest mr-3">DATA_HARVEST:</span>
          <span className="text-3xl font-bold rainbow-text-animated">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-lg mb-8">
          <SnakeGame onScoreChange={setScore} />
        </div>
      </main>

      {/* Footer / Music Player */}
      <footer className="w-full p-6 relative z-10 mt-auto">
        <div className="absolute top-0 left-0 w-full h-1 rainbow-bg" />
        <MusicPlayer />
      </footer>
    </div>
  );
}
