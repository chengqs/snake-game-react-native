import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  return (
    <View style={styles.container}>
      <SnakeGame />
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
