'use client';
import React from 'react';
import Cell from './Cell';
import type { TETROMINOS } from '@/lib/tetris';

type StageProps = {
  stage: (string | number)[][][];
};

const Stage: React.FC<StageProps> = ({ stage }) => (
  <div className="grid grid-cols-10 gap-px border-2 border-muted bg-background" style={{ 
    width: '100%', 
    maxWidth: '25vw', 
    maxHeight: '80vh',
    gridTemplateRows: `repeat(${stage.length}, 1fr)`,
  }}>
    {stage.map((row) =>
      row.map((cell, x) => <Cell key={x} type={cell[0] as keyof typeof TETROMINOS} />)
    )}
  </div>
);

export default Stage;
