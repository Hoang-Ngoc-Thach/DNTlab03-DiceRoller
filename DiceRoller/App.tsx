import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

function App() {
  const [dice1, setDice1] = useState(1);
  const [dice2, setDice2] = useState(1);

  const rollDice = () => {
    const newDice1 = Math.floor(Math.random() * 6) + 1;
    const newDice2 = Math.floor(Math.random() * 6) + 1;

    setDice1(newDice1);
    setDice2(newDice2);
  };

  const diceImages = {
    1: require('./assets/images/d1.png'),
    2: require('./assets/images/d2.png'),
    3: require('./assets/images/d3.png'),
    4: require('./assets/images/d4.png'),
    5: require('./assets/images/d5.png'),
    6: require('./assets/images/d6.png'),
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Dice Roller</Text>

      <View style={styles.diceContainer}>
        <Image source={diceImages[dice1]} style={styles.dice} />

        <Image source={diceImages[dice2]} style={styles.dice} />
      </View>

      <Pressable style={styles.button} onPress={rollDice}>
        <Text style={styles.buttonText}>LẮC XÚC XẮC</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 40,
  },

  diceContainer: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 40,
  },

  dice: {
    width: 130,
    height: 130,
  },

  button: {
    backgroundColor: '#1976D2',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default App;
