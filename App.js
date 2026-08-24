import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import PantallaPerfil from './screens/PantallaPerfil';

export default function App() {
  return (
    <SafeAreaView style={styles.contenedor}>
      <StatusBar style="dark" />
      <PantallaPerfil />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#F4F7F6',
  },
});
