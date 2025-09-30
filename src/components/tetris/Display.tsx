'use client';
import React from 'react';

type DisplayProps = {
  gameOver?: boolean;
  text: string;
};

const Display: React.FC<DisplayProps> = ({ gameOver, text }) => (
  <div className={`flex items-center justify-start text-lg p-4 rounded-lg border-4 border-muted w-full mb-4 ${gameOver ? 'text-red-500' : 'text-foreground'}`}>
    {text}
  </div>
);

export default Display;
