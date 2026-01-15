import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { GameBoard } from './GameBoard';
import { Controls } from './Controls';
import { Direction, Position, GameState } from '../types/game';
import {
    BOARD_SIZE,
    GAME_SPEED,
    INITIAL_SNAKE,
    INITIAL_DIRECTION,
    DIRECTION_VECTORS,
} from '../constants/game';
import { colors } from '../styles/colors';

export const SnakeGame: React.FC = () => {
    const [gameState, setGameState] = useState<GameState>({
        snake: INITIAL_SNAKE,
        food: generateFood(INITIAL_SNAKE),
        direction: INITIAL_DIRECTION,
        score: 0,
        gameOver: false,
        isPaused: false,
    });

    const [gameStarted, setGameStarted] = useState(false);
    const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
    const directionQueueRef = useRef<Direction[]>([]);

    // Generate random food position
    function generateFood(snake: Position[]): Position {
        let newFood: Position;
        do {
            newFood = {
                x: Math.floor(Math.random() * BOARD_SIZE),
                y: Math.floor(Math.random() * BOARD_SIZE),
            };
        } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
        return newFood;
    }

    // Check if position is valid
    const isValidPosition = (pos: Position): boolean => {
        return pos.x >= 0 && pos.x < BOARD_SIZE && pos.y >= 0 && pos.y < BOARD_SIZE;
    };

    // Check if snake collides with itself
    const checkSelfCollision = (head: Position, body: Position[]): boolean => {
        return body.some(segment => segment.x === head.x && segment.y === head.y);
    };

    // Game loop
    const gameLoop = useCallback(() => {
        setGameState(prevState => {
            if (prevState.gameOver || prevState.isPaused) {
                return prevState;
            }

            // Get next direction from queue or use current direction
            const nextDirection = directionQueueRef.current.shift() || prevState.direction;
            const vector = DIRECTION_VECTORS[nextDirection];
            const head = prevState.snake[0];
            const newHead: Position = {
                x: head.x + vector.x,
                y: head.y + vector.y,
            };

            // Check wall collision
            if (!isValidPosition(newHead)) {
                return { ...prevState, gameOver: true };
            }

            // Check self collision
            if (checkSelfCollision(newHead, prevState.snake)) {
                return { ...prevState, gameOver: true };
            }

            // Create new snake
            const newSnake = [newHead, ...prevState.snake];

            // Check if food is eaten
            if (newHead.x === prevState.food.x && newHead.y === prevState.food.y) {
                return {
                    ...prevState,
                    snake: newSnake,
                    food: generateFood(newSnake),
                    score: prevState.score + 10,
                    direction: nextDirection,
                };
            } else {
                // Remove tail if no food eaten
                newSnake.pop();
                return {
                    ...prevState,
                    snake: newSnake,
                    direction: nextDirection,
                };
            }
        });
    }, []);

    // Handle direction change
    const handleDirectionChange = useCallback((newDirection: Direction) => {
        setGameState(prevState => {
            const currentDirection = directionQueueRef.current.length > 0
                ? directionQueueRef.current[directionQueueRef.current.length - 1]
                : prevState.direction;

            // Prevent opposite direction
            const opposites = {
                [Direction.UP]: Direction.DOWN,
                [Direction.DOWN]: Direction.UP,
                [Direction.LEFT]: Direction.RIGHT,
                [Direction.RIGHT]: Direction.LEFT,
            };

            if (opposites[currentDirection] !== newDirection &&
                directionQueueRef.current.length < 2) {
                directionQueueRef.current.push(newDirection);
            }

            return prevState;
        });
    }, []);

    // Keyboard controls
    useEffect(() => {
        if (Platform.OS === 'web') {
            const handleKeyPress = (e: KeyboardEvent) => {
                if (!gameStarted || gameState.gameOver) return;

                switch (e.key) {
                    case 'ArrowUp':
                        e.preventDefault();
                        handleDirectionChange(Direction.UP);
                        break;
                    case 'ArrowDown':
                        e.preventDefault();
                        handleDirectionChange(Direction.DOWN);
                        break;
                    case 'ArrowLeft':
                        e.preventDefault();
                        handleDirectionChange(Direction.LEFT);
                        break;
                    case 'ArrowRight':
                        e.preventDefault();
                        handleDirectionChange(Direction.RIGHT);
                        break;
                    case ' ':
                        e.preventDefault();
                        togglePause();
                        break;
                }
            };

            window.addEventListener('keydown', handleKeyPress);
            return () => window.removeEventListener('keydown', handleKeyPress);
        }
    }, [gameStarted, gameState.gameOver, handleDirectionChange]);

    // Start/stop game loop
    useEffect(() => {
        if (gameStarted && !gameState.gameOver && !gameState.isPaused) {
            gameLoopRef.current = setInterval(gameLoop, GAME_SPEED);
            return () => {
                if (gameLoopRef.current) {
                    clearInterval(gameLoopRef.current);
                }
            };
        }
    }, [gameStarted, gameState.gameOver, gameState.isPaused, gameLoop]);

    const startGame = () => {
        setGameState({
            snake: INITIAL_SNAKE,
            food: generateFood(INITIAL_SNAKE),
            direction: INITIAL_DIRECTION,
            score: 0,
            gameOver: false,
            isPaused: false,
        });
        directionQueueRef.current = [];
        setGameStarted(true);
    };

    const togglePause = () => {
        if (gameStarted && !gameState.gameOver) {
            setGameState(prev => ({ ...prev, isPaused: !prev.isPaused }));
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>🐍 贪吃蛇</Text>

            <View style={styles.scoreContainer}>
                <Text style={styles.score}>得分: {gameState.score}</Text>
                {gameState.isPaused && <Text style={styles.pausedText}>暂停</Text>}
            </View>

            <GameBoard snake={gameState.snake} food={gameState.food} />

            {!gameStarted && (
                <View style={styles.overlay}>
                    <Text style={styles.overlayTitle}>欢迎来到贪吃蛇!</Text>
                    <Text style={styles.overlayText}>使用方向键或下方按钮控制</Text>
                    <TouchableOpacity style={styles.startButton} onPress={startGame}>
                        <Text style={styles.startButtonText}>开始游戏</Text>
                    </TouchableOpacity>
                </View>
            )}

            {gameState.gameOver && (
                <View style={styles.overlay}>
                    <Text style={styles.gameOverText}>游戏结束!</Text>
                    <Text style={styles.finalScore}>最终得分: {gameState.score}</Text>
                    <TouchableOpacity style={styles.startButton} onPress={startGame}>
                        <Text style={styles.startButtonText}>重新开始</Text>
                    </TouchableOpacity>
                </View>
            )}

            <Controls
                onDirectionChange={handleDirectionChange}
                disabled={!gameStarted || gameState.gameOver}
            />

            {gameStarted && !gameState.gameOver && (
                <TouchableOpacity style={styles.pauseButton} onPress={togglePause}>
                    <Text style={styles.pauseButtonText}>
                        {gameState.isPaused ? '继续' : '暂停'}
                    </Text>
                </TouchableOpacity>
            )}

            <Text style={styles.hint}>
                💡 提示: 使用键盘方向键或触摸按钮控制蛇的移动
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 20,
        textShadowColor: colors.snake,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
    },
    scoreContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    score: {
        fontSize: 24,
        fontWeight: '600',
        color: colors.text,
        marginRight: 16,
    },
    pausedText: {
        fontSize: 20,
        fontWeight: '600',
        color: colors.food,
    },
    overlay: {
        position: 'absolute',
        backgroundColor: 'rgba(10, 14, 39, 0.95)',
        padding: 40,
        borderRadius: 16,
        alignItems: 'center',
        zIndex: 10,
        borderWidth: 2,
        borderColor: colors.snake,
    },
    overlayTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 12,
    },
    overlayText: {
        fontSize: 16,
        color: colors.textSecondary,
        marginBottom: 24,
        textAlign: 'center',
    },
    gameOverText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.gameOver,
        marginBottom: 16,
    },
    finalScore: {
        fontSize: 24,
        color: colors.text,
        marginBottom: 24,
    },
    startButton: {
        backgroundColor: colors.button,
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 12,
        shadowColor: colors.button,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
    },
    startButtonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
    },
    pauseButton: {
        backgroundColor: colors.button,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
        marginTop: 16,
    },
    pauseButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
    },
    hint: {
        fontSize: 14,
        color: colors.textSecondary,
        marginTop: 20,
        textAlign: 'center',
    },
});
