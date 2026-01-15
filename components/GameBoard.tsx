import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Position } from '../types/game';
import { BOARD_SIZE, CELL_SIZE } from '../constants/game';
import { colors } from '../styles/colors';

interface GameBoardProps {
    snake: Position[];
    food: Position;
}

export const GameBoard: React.FC<GameBoardProps> = ({ snake, food }) => {
    const renderCell = (x: number, y: number) => {
        const isSnakeHead = snake[0]?.x === x && snake[0]?.y === y;
        const isSnakeBody = snake.some((segment, index) =>
            index > 0 && segment.x === x && segment.y === y
        );
        const isFood = food.x === x && food.y === y;

        let cellStyle;
        if (isSnakeHead) {
            cellStyle = [styles.cell, styles.snakeHead];
        } else if (isSnakeBody) {
            cellStyle = [styles.cell, styles.snakeBody];
        } else if (isFood) {
            cellStyle = [styles.cell, styles.food];
        } else {
            cellStyle = styles.cell;
        }

        return (
            <View key={`${x}-${y}`} style={cellStyle} />
        );
    };

    const renderBoard = () => {
        const rows = [];
        for (let y = 0; y < BOARD_SIZE; y++) {
            const cells = [];
            for (let x = 0; x < BOARD_SIZE; x++) {
                cells.push(renderCell(x, y));
            }
            rows.push(
                <View key={y} style={styles.row}>
                    {cells}
                </View>
            );
        }
        return rows;
    };

    return (
        <View style={styles.board}>
            {renderBoard()}
        </View>
    );
};

const styles = StyleSheet.create({
    board: {
        backgroundColor: colors.boardBackground,
        borderWidth: 2,
        borderColor: colors.gridLine,
        borderRadius: 8,
        padding: 4,
    },
    row: {
        flexDirection: 'row',
    },
    cell: {
        width: CELL_SIZE,
        height: CELL_SIZE,
        margin: 0.5,
        borderRadius: 2,
        backgroundColor: 'transparent',
    },
    snakeHead: {
        backgroundColor: colors.snakeHead,
        borderRadius: 3,
        shadowColor: colors.snakeHead,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 4,
    },
    snakeBody: {
        backgroundColor: colors.snake,
        borderRadius: 2,
    },
    food: {
        backgroundColor: colors.food,
        borderRadius: CELL_SIZE / 2,
        shadowColor: colors.food,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 4,
    },
});
