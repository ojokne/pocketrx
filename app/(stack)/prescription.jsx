import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Picker, ScrollView } from 'react-native';

const PrescriptionScreen = () => {
  const [drugName, setDrugName] = useState('');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [gender, setGender] = useState('male');
  const [pregnant, setPregnant] = useState('no');
  const [breastfeeding, setBreastfeeding] = useState('no');
  const [prescription, setPrescription] = useState('');

  const generatePrescription = () => {
    // Placeholder logic; replace with clinical rules based on Uganda Clinical Guidelines
    let result = `Prescription for ${drugName}:\n`;
    result += `Patient: ${age} years old, ${weight}kg, ${gender}\n`;
    if (gender === 'female') {
      result += `Pregnant: ${pregnant}, Breastfeeding: ${breastfeeding}\n`;
    }
    result += `\n→ Take ${drugName} 500mg every 8 hours for 5 days.`;

    setPrescription(result);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Drug Name:</Text>
      <TextInput style={styles.input} value={drugName} onChangeText={setDrugName} />

      <Text style={styles.label}>Age (years):</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={age} onChangeText={setAge} />

      <Text style={styles.label}>Weight (kg):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
      />

      <Text style={styles.label}>Gender:</Text>
      <Picker
        selectedValue={gender}
        onValueChange={(value) => setGender(value)}
        style={styles.picker}>
        <Picker.Item label="Male" value="male" />
        <Picker.Item label="Female" value="female" />
      </Picker>

      {gender === 'female' && (
        <>
          <Text style={styles.label}>Pregnant?</Text>
          <Picker
            selectedValue={pregnant}
            onValueChange={(value) => setPregnant(value)}
            style={styles.picker}>
            <Picker.Item label="No" value="no" />
            <Picker.Item label="Yes" value="yes" />
          </Picker>

          <Text style={styles.label}>Breastfeeding?</Text>
          <Picker
            selectedValue={breastfeeding}
            onValueChange={(value) => setBreastfeeding(value)}
            style={styles.picker}>
            <Picker.Item label="No" value="no" />
            <Picker.Item label="Yes" value="yes" />
          </Picker>
        </>
      )}

      <Button title="Generate Prescription" onPress={generatePrescription} />

      {prescription !== '' && (
        <View style={styles.outputBox}>
          <Text style={styles.prescriptionText}>{prescription}</Text>
        </View>
      )}
    </ScrollView>
  );
};

export default PrescriptionScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
  },
  picker: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    marginTop: 5,
    marginBottom: 10,
  },
  outputBox: {
    marginTop: 20,
    backgroundColor: '#e0f7fa',
    padding: 15,
    borderRadius: 8,
  },
  prescriptionText: {
    fontSize: 16,
    fontFamily: 'monospace',
  },
});
