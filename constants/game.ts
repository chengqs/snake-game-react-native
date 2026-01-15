import { Direction, Position } from '../types/game';

export const BOARD_SIZE = 20;
export const CELL_SIZE = 15;
export const GAME_SPEED = 150; // milliseconds

export const INITIAL_SNAKE: Position[] = [
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 10, y: 12 },
];

export const INITIAL_DIRECTION = Direction.UP;

export const DIRECTION_VECTORS = {
    [Direction.UP]: { x: 0, y: -1 },
    [Direction.DOWN]: { x: 0, y: 1 },
    [Direction.LEFT]: { x: -1, y: 0 },
    [Direction.RIGHT]: { x: 1, y: 0 },
};
