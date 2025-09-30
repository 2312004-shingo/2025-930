# **App Name**: Tetris Voyage

## Core Features:

- Game Field Initialization: Initialize a 10x20 grid as the playing field.
- Tetromino Generation: Randomly generate one of the 7 standard Tetris tetrominoes at the top of the game field.
- Tetromino Movement: Allow the active tetromino to move left and right within the bounds of the playing field, responding to player input.
- Soft Drop: Accelerate the fall speed of the current tetromino in response to the player pressing the down key.
- Collision Detection: Detect collisions between the active tetromino and the edges of the game field or already placed blocks, preventing illegal movements.
- Lockdown: Detect when the active tetromino can no longer move downwards. After a brief pause, lock the tetromino in place.
- Row Completion Check: Check for any completed rows after a tetromino is locked. Award points and clear complete rows.

## Style Guidelines:

- Primary color: Deep purple (#673AB7) to give a modern, energetic vibe to the shapes.
- Background color: Dark gray (#303030) to allow the bright colors of the shapes to pop.
- Accent color: Cyan (#00BCD4) to highlight important UI elements like score and level.
- Body and headline font: 'Space Grotesk' sans-serif font, to give a modern and computerized feeling
- Simple, geometric icons for settings, score, and other UI elements.
- The game field is centered with the score, level, and controls displayed around it.
- Smooth transitions for tetromino movements and row clearing effects.