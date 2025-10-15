
{/* Kajaj fatima Ezzahra G 41*/}


import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('./assets/emsiLogo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.schoolName}>EMSI CENTRE</Text>
      </View>
      <View style={styles.info}>
        <View style={styles.row}>
          <Text style={styles.label}>Nom: </Text>
          <Text style={styles.value}>TENSAOUI</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Prénom: </Text>
          <Text style={styles.value}>ALI</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Année universitaire: </Text>
          <Text style={styles.value}>2025 / 2026</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f6f7fb',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
    marginRight: 10,
  },
  schoolName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    letterSpacing: 1,
  },
  info: {
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  value: {
    fontSize: 17,
    color: '#111827',
    fontWeight: 'bold',
  },
});
