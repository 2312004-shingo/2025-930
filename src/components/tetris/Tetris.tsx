'use client';
import React, { useState } from 'react';
import { createStage, checkCollision } from '@/lib/tetris';

import { usePlayer } from '@/hooks/tetris/use-player';
import { useStage } from '@/hooks/tetris/use-stage';
import { useInterval } from '@/hooks/tetris/use-interval';
import { useGameStatus } from '@/hooks/tetris/use-game-status';

import Stage from './Stage';
import Display from './Display';
import { Button } from '@/components/ui/button';

const Tetris: React.FC = () => {
  const [dropTime, setDropTime] = useState<number | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const { player, updatePlayerPos, resetPlayer, playerRotate } = usePlayer();
  const { stage, setStage, rowsCleared } = useStage(player, resetPlayer);
  const { score, setScore, rows, setRows, level, setLevel } = useGameStatus(rowsCleared);

  const movePlayer = (dir: number) => {
    if (!checkCollision(player, stage, { x: dir, y: 0 })) {
      updatePlayerPos({ x: dir, y: 0, collided: false });
    }
  };

  const startGame = () => {
    setStage(createStage());
    setDropTime(1000);
    resetPlayer();
    setGameOver(false);
    setScore(0);
    setRows(0);
    setLevel(0);
  };

  const drop = () => {
    if (rows > (level + 1) * 10) {
      setLevel(prev => prev + 1);
      setDropTime(1000 / (level + 1) + 200);
    }

    if (!checkCollision(player, stage, { x: 0, y: 1 })) {
      updatePlayerPos({ x: 0, y: 1, collided: false });
    } else {
      if (player.pos.y < 1) {
        setGameOver(true);
        setDropTime(null);
      }
      updatePlayerPos({ x: 0, y: 0, collided: true });
    }
  };

  const keyUp = ({ keyCode }: { keyCode: number }) => {
    if (!gameOver) {
      if (keyCode === 40) { // Down arrow
        setDropTime(1000 / (level + 1) + 200);
      }
    }
  };

  const dropPlayer = () => {
    setDropTime(null);
    drop();
  };

  const hardDrop = () => {
    if (gameOver) return;

    if (checkCollision(player, stage, { x: 0, y: 1 })) {
      drop();
      return;
    }

    let y_offset = 0;
    while (!checkCollision(player, stage, { x: 0, y: y_offset + 1 })) {
      y_offset += 1;
    }

    setDropTime(null);
    updatePlayerPos({ x: 0, y: y_offset, collided: true });
  };
  
  const move = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!gameOver) {
      if (e.keyCode === 37) { // Left arrow
        movePlayer(-1);
      } else if (e.keyCode === 39) { // Right arrow
        movePlayer(1);
      } else if (e.keyCode === 40) { // Down arrow
        dropPlayer();
      } else if (e.keyCode === 38) { // Up arrow (rotate)
        playerRotate(stage, 1);
      } else if (e.keyCode === 32) { // Space
        e.preventDefault();
        hardDrop();
      }
    }
  };

  useInterval(() => {
    drop();
  }, dropTime);

  return (
    <div
      className="w-full h-full bg-background p-4 rounded-lg shadow-2xl"
      role="button"
      tabIndex={0}
      onKeyDown={move}
      onKeyUp={keyUp}
    >
        <div className="flex gap-8">
            <Stage stage={stage} />
            <aside className="w-1/3 p-4 flex flex-col justify-between">
                <div>
                    {gameOver ? (
                        <Display gameOver={gameOver} text="Game Over" />
                    ) : (
                        <div>
                        <Display text={`Score: ${score}`} />
                        <Display text={`Rows: ${rows}`} />
                        <Display text={`Level: ${level}`} />
                        </div>
                    )}
                </div>
                <Button onClick={startGame} className="w-full font-headline text-lg py-6">
                    Start Game
                </Button>
            </aside>
        </div>
    </div>
  );
};

export default Tetris;
