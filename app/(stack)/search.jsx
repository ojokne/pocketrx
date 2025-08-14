import React, { useState } from 'react';
import { View, TextInput, Text, FlatList, StyleSheet } from 'react-native';

const DrugSearchScreen = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const drugsDatabase = [
    { name: 'Paracetamol', details: 'Used for pain and fever. Adult dose: 500mg every 8h.' },
    {
      name: 'Amoxicillin',
      details: 'Antibiotic for bacterial infections. Adult dose: 500mg every 8h.',
    },
  ];

  const handleSearch = (text) => {
    setQuery(text);
    const filtered = drugsDatabase.filter((drug) =>
      drug.name.toLowerCase().includes(text.toLowerCase()),
    );
    setResults(filtered);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Search for a Drug:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter drug name"
        value={query}
        onChangeText={handleSearch}
      />
      <FlatList
        data={results}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <View style={styles.resultItem}>
            <Text style={styles.drugName}>{item.name}</Text>
            <Text style={styles.details}>{item.details}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default DrugSearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
  },
  resultItem: {
    padding: 15,
    backgroundColor: '#f1f1f1',
    marginBottom: 10,
    borderRadius: 8,
  },
  drugName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  details: {
    marginTop: 5,
    fontSize: 16,
  },
});
