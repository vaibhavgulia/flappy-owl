
import { useState, useEffect, useRef } from 'react';

import ParticleRays from './components/ParticleRays';
import Owl from './components/Owl';
import Obstacles from './components/Obstacles';

import './App.css';

function createObstacles() {
  return [
    { id: 1, x: window.innerWidth + 100, topHeight: 180, passed: false },
    { id: 2, x: window.innerWidth + 320, topHeight: 260, passed: false }
  ];
}

function App() {
  const [owlY, setOwlY] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  // Every jump increases this number and triggers a background ripple
  const [rippleTrigger, setRippleTrigger] = useState(0);

  const velocity = useRef(0);
  const position = useRef(0);

  const [obstacles, setObstacles] = useState(createObstacles);
  const obstaclesRef = useRef(obstacles);

  // Main game loop
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    let animationFrame;

    const update = () => {
      // Gravity
      velocity.current += 0.35;

      const nextY = position.current + velocity.current;

      const owlCenterY = window.innerHeight / 2 + nextY;

      const owlHalfWidth = 25;
      const owlHalfHeight = 15;

      const owlLeft = window.innerWidth / 2 - owlHalfWidth;
      const owlRight = window.innerWidth / 2 + owlHalfWidth;

      const owlTop = owlCenterY - owlHalfHeight;
      const owlBottom = owlCenterY + owlHalfHeight;

      // Screen boundary detection
      if (owlTop <= 0 || owlBottom >= window.innerHeight) {
        setBestScore(current => Math.max(current, score));
        setGameOver(true);
        return;
      }

      position.current = nextY;
      setOwlY(nextY);

      // Difficulty progression
      const gameSpeed = Math.min(3 + score * 0.15, 7);
      const gapSize = Math.max(150, 190 - score * 2);

      // Move obstacles
      const moved = obstaclesRef.current.map(obstacle => ({
        ...obstacle,
        x: obstacle.x - gameSpeed
      }));

      // Recycle obstacles
      const updated = moved.map(obstacle => {
        if (obstacle.x < -75) {
          const rightmost = Math.max(
            ...moved.map(item => item.x)
          );

          return {
            ...obstacle,
            x: Math.max(rightmost + 220, window.innerWidth + 100),
            topHeight: Math.floor(Math.random() * 100) + 130,
            passed: false
          };
        }

        return obstacle;
      });

      // Collision and scoring
      const scoredObstacles = updated.map(obstacle => {
        const gapTop = obstacle.topHeight;
        const gapBottom = obstacle.topHeight + gapSize;

        const horizontalCollision =
          owlRight > obstacle.x &&
          owlLeft < obstacle.x + 75;

        const hitTopBar = owlTop < gapTop;
        const hitBottomBar = owlBottom > gapBottom;

        if (horizontalCollision && (hitTopBar || hitBottomBar)) {
          setBestScore(current => Math.max(current, score));
          setGameOver(true);
        }

        if (!obstacle.passed && obstacle.x + 75 < owlLeft) {
          setScore(current => current + 1);

          return {
            ...obstacle,
            passed: true
          };
        }

        return obstacle;
      });

      obstaclesRef.current = scoredObstacles;
      setObstacles(scoredObstacles);

      animationFrame = requestAnimationFrame(update);
    };

    animationFrame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(animationFrame);
  }, [gameStarted, gameOver, score]);

  // Start, flap or restart
  const handleAction = () => {
    if (gameOver) {
      position.current = 0;
      velocity.current = 0;

      const freshObstacles = createObstacles();

      obstaclesRef.current = freshObstacles;
      setObstacles(freshObstacles);

      setOwlY(0);
      setScore(0);
      setGameOver(false);
      setGameStarted(true);

      return;
    }

    if (!gameStarted) {
      setGameStarted(true);
      return;
    }

    // Make owl jump
    velocity.current = -7;

    // Trigger background ripple on every jump
    setRippleTrigger(current => current + 1);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = event => {
      if (event.code === 'Space') {
        event.preventDefault();
        handleAction();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gameStarted, gameOver]);

  return (
    <div className="app" onClick={handleAction}>

      <ParticleRays
        color="#8b2cff"
        particleColor="#d36bff"
        intensity={1}
        spread={1}
        length={1}
        originX={0.5}
        angle={0}
        rayCount={12}
        particleCount={16500}
        particleSize={1}
        speed={1}
        sparkle={1}
        rippleStrength={1}
        intro={true}
        rippleTrigger={rippleTrigger}
      />

      {/* Obstacles */}
      {obstacles.map(obstacle => (
        <Obstacles
          key={obstacle.id}
          x={obstacle.x}
          topHeight={obstacle.topHeight}
          gap={Math.max(150, 190 - score * 2)}
        />
      ))}

      {/* Owl */}
      <Owl y={owlY} />

      {/* Score */}
      {gameStarted && !gameOver && (
        <div className="score-display">
          {score}
        </div>
      )}

      {/* Start screen */}
      {!gameStarted && !gameOver && (
        <div className="start-screen">
          <h1>FLAPPY OWL</h1>
          <p>A MIDNIGHT ARCADE ADVENTURE</p>

          <button
            onClick={event => {
              event.stopPropagation();
              handleAction();
            }}
          >
            START GAME
          </button>

          <span>PRESS SPACE OR CLICK TO BEGIN</span>
        </div>
      )}

      {/* Game over */}
      {gameOver && (
        <div className="game-over-screen">
          <h1>GAME OVER</h1>
          <p>THE NIGHT CLAIMS ANOTHER OWL...</p>

          <p>SCORE: {score}</p>
          <p>BEST: {Math.max(bestScore, score)}</p>

          <button
            onClick={event => {
              event.stopPropagation();
              handleAction();
            }}
          >
            PLAY AGAIN
          </button>
        </div>
      )}

    </div>
  );
}

export default App;
