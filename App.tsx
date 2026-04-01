import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput } from 'react-native'
import Card from './src/components/Card';
import Home from './src/pages/Home';
import { useState } from 'react';
import TodoPage from './src/pages/TodoPage';

export default function App() {



  return (
    <TodoPage />

    //<Home />
    /*<View style={styles.container}>
      <Text style={styles.title}>Meu app</Text>
      <Text style={styles.subtitle}>Aprendendo React Native</Text>
      <Card title='Aula 1' description='Introducao ao ReactNative' />
      <Card title='Aula 2' description='Hooks' color='#e91e63' />
    </View>*/
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8
  },
  subtitle:{
    fontSize: 16,
    color: '#666'
  }
});
