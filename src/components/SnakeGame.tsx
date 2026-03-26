import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 120;
const RAINBOW_COLORS = ['#FFD700', '#C0C0C0', '#DAA520', '#A9A9A9', '#B8860B', '#E5E4E2'];

type Point = { x: number; y: number };

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    const isOnSnake = snake.some(
      (segment) => segment.x === newFood.x && segment.y === newFood.y
    );
    if (!isOnSnake) break;
  }
  return newFood;
};

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

export default function SnakeGame({ onScoreChange }: SnakeGameProps) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  
  const directionRef = useRef(direction);
  directionRef.current = direction;

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    onScoreChange(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    setFood(generateFood(INITIAL_SNAKE));
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (gameOver) return;
      
      if (e.key === ' ') {
        setIsPaused((p) => !p);
        e.preventDefault();
        return;
      }

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (currentDir.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
          if (currentDir.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
          if (currentDir.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
          if (currentDir.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    },
    [gameOver]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        if (
          prevSnake.some(
            (segment) => segment.x === newHead.x && segment.y === newHead.y
          )
        ) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          const newScore = score + 10;
          setScore(newScore);
          onScoreChange(newScore);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameInterval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameInterval);
  }, [food, gameOver, isPaused, score, onScoreChange]);

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-md mx-auto font-mono">
      <div 
        className="relative bg-black border-4 border-white overflow-hidden"
        style={{
          width: '100%',
          aspectRatio: '1/1',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
        }}
      >
        {/* Render Snake (Human Women) */}
        {snake.map((segment, index) => {
          const color = RAINBOW_COLORS[index % RAINBOW_COLORS.length];
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`flex items-center justify-center ${index === 0 ? 'z-10' : ''}`}
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
                fontSize: '1.2rem',
                textShadow: index === 0 ? `0 0 10px ${color}` : `0 0 2px ${color}`
              }}
            >
              👩
            </div>
          );
        })}

        {/* Render Food (Human Target) */}
        <div
          className="animate-pulse rainbow-hue flex items-center justify-center"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
            fontSize: '1.2rem',
            textShadow: '0 0 10px #ff0000'
          }}
        >
          🏃
        </div>

        {/* Overlays */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 border-4 border-[#FFD700] rainbow-hue">
            <h2 className="glitch text-5xl font-black text-white mb-2 tracking-widest rainbow-hue" data-text={`SCORE: ${score}`}>SCORE: {score}</h2>
            <p className="text-[#FFD700] mb-8 text-2xl uppercase tracking-widest rainbow-hue">PLAYER_NAME</p>
            <button
              onClick={resetGame}
              className="px-8 py-3 bg-[#C0C0C0] text-black text-2xl font-bold tracking-widest uppercase hover:bg-[#FFD700] hover:text-white transition-none border-2 border-transparent hover:border-[#C0C0C0] rainbow-hue"
            >
              [ PLAY ]
            </button>
          </div>
        )}

        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-20">
            <h2 className="glitch text-5xl font-black text-white tracking-widest rainbow-hue" data-text="PROCESS_HALTED">PROCESS_HALTED</h2>
          </div>
        )}
      </div>
      
      <div className="mt-8 text-[#C0C0C0] text-xl tracking-widest uppercase flex flex-col items-center gap-2 rainbow-hue">
        <span>INPUT_VECTOR: [W,A,S,D] OR [ARROWS]</span>
        <span>INTERRUPT: [SPACE]</span>
      </div>
    </div>
  );
}
