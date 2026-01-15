import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Direction } from '../types/game';
import { colors } from '../styles/colors';

interface ControlsProps {
    onDirectionChange: (direction: Direction) => void;
    disabled: boolean;
}

export const Controls: React.FC<ControlsProps> = ({ onDirectionChange, disabled }) => {
    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <TouchableOpacity
                    style={[styles.button, disabled && styles.buttonDisabled]}
                    onPress={() => onDirectionChange(Direction.UP)}
                    disabled={disabled}
                >
                    <Text style={styles.buttonText}>↑</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.row}>
                <TouchableOpacity
                    style={[styles.button, disabled && styles.buttonDisabled]}
                    onPress={() => onDirectionChange(Direction.LEFT)}
                    disabled={disabled}
                >
                    <Text style={styles.buttonText}>←</Text>
                </TouchableOpacity>
                <View style={styles.spacer} />
                <TouchableOpacity
                    style={[styles.button, disabled && styles.buttonDisabled]}
                    onPress={() => onDirectionChange(Direction.RIGHT)}
                    disabled={disabled}
                >
                    <Text style={styles.buttonText}>→</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.row}>
                <TouchableOpacity
                    style={[styles.button, disabled && styles.buttonDisabled]}
                    onPress={() => onDirectionChange(Direction.DOWN)}
                    disabled={disabled}
                >
                    <Text style={styles.buttonText}>↓</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginTop: 20,
    },
    row: {
        flexDirection: 'row',
        marginVertical: 4,
    },
    button: {
        width: 60,
        height: 60,
        backgroundColor: colors.button,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 4,
        shadowColor: colors.button,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    buttonDisabled: {
        backgroundColor: colors.gridLine,
        shadowOpacity: 0,
    },
    buttonText: {
        fontSize: 28,
        color: colors.text,
        fontWeight: 'bold',
    },
    spacer: {
        width: 60,
        marginHorizontal: 4,
    },
});
