import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Dog = (props) => {
  return (
    <View style={styles.container}>
      <Text>Nome: {props.name}</Text>
      <Text>Raça: {props.breed}</Text>
      <Text>Idade: {props.age} anos</Text>
      <Text>Peso: {props.weight} kg</Text>
      <Text>Tamanho: {props.size}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    margin: 10,
    backgroundColor: '#e0e0ff',
    borderRadius: 5,
  },
});

export default Dog;