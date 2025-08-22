import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Cat = (props) => {
  return (
    <View style={styles.container}>
      <Text>Nome: {props.name}</Text>
      <Text>Idade: {props.age} anos</Text>
      <Text>Peso: {props.weight} kg</Text>
      <Text>Altura: {props.height} cm</Text>
      <Text>Cor: {props.color}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    margin: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
  },
});

export default Cat;