import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: "NOISE_PROTOCOL_01",
    artist: "UNKNOWN_ENTITY",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "CORRUPTED_SECTOR",
    artist: "SYSTEM_ERR",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "DATA_LEAK",
    artist: "NULL_POINTER",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Audio play failed:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration > 0) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnded = () => {
    playNext();
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
      setProgress(percentage * 100);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-black border-4 border-[#C0C0C0] rainbow-hue p-4 font-mono shadow-[4px_4px_0px_0px_rgba(255,215,0,1)] relative">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />
      
      <div className="absolute top-0 right-0 bg-[#FFD700] text-black px-2 py-1 text-sm font-bold">
        AUDIO_STREAM
      </div>

      <div className="flex items-center gap-4 mb-4 mt-4">
        <div className="relative w-16 h-16 border-2 border-[#FFD700] shrink-0 overflow-hidden">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover grayscale contrast-200"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 bg-[#C0C0C0]/30 flex items-center justify-center mix-blend-difference">
              <span className="text-[#FFD700] text-2xl font-black animate-ping">!</span>
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-[#C0C0C0] text-xl font-bold truncate tracking-widest">
            {currentTrack.title}
          </h3>
          <p className="text-[#FFD700] text-sm uppercase tracking-widest truncate mt-1">{currentTrack.artist}</p>
        </div>
        
        <button 
          onClick={toggleMute}
          className="text-[#C0C0C0] hover:text-[#FFD700] hover:bg-[#C0C0C0] transition-none p-2 border-2 border-transparent hover:border-[#FFD700] text-xl font-bold"
        >
          {isMuted ? "[ MUTE ]" : "[ VOL ]"}
        </button>
      </div>

      {/* Progress Bar */}
      <div 
        className="h-4 bg-black border-2 border-[#FFD700] mb-5 cursor-pointer relative"
        onClick={handleProgressClick}
      >
        <div 
          className="absolute top-0 left-0 h-full rainbow-bg transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-8">
        <button 
          onClick={playPrev}
          className="text-[#FFD700] text-2xl font-bold hover:text-black hover:bg-[#FFD700] px-2 transition-none"
        >
          {"<<"}
        </button>
        
        <button 
          onClick={togglePlay}
          className="text-3xl font-bold text-[#C0C0C0] hover:text-black hover:bg-[#C0C0C0] px-4 py-1 transition-none border-2 border-[#C0C0C0] hover:border-black"
        >
          {isPlaying ? "||" : ">"}
        </button>
        
        <button 
          onClick={playNext}
          className="text-[#FFD700] text-2xl font-bold hover:text-black hover:bg-[#FFD700] px-2 transition-none"
        >
          {">>"}
        </button>
      </div>
    </div>
  );
}
