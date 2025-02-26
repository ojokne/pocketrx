import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Prescriptions() {
  const [patient, setPatient] = useState({
    age: "",
    weight: "",
    gender: "male", // Default value
    drugName: ""
  });

  const [showResults, setShowResults] = useState(false);
  const [prescription, setPrescription] = useState(null);

  const handleGenderSelect = (gender) => {
    setPatient({ ...patient, gender });
  };

  const handleCreatePrescription = () => {
    // In a real app, you would call your API here
    // For now, we'll simulate a prescription result
    setPrescription({
      drugName: patient.drugName,
      dosageForm: "Tablet",
      uses: "Treatment of bacterial infections",
      doseAndDuration: "500mg twice daily for 7 days",
      contraindications: "Hypersensitivity to the drug or any components",
      sideEffects: "Nausea, diarrhea, abdominal pain",
      patientInstructions: "Take with food. Complete the full course even if feeling better.",
      pregnancySafety: "Category B - No evidence of risk",
      breastfeedingSafety: "Compatible with breastfeeding",
      caution: "May cause dizziness. Avoid driving or operating machinery until effects are known."
    });
    setShowResults(true);
  };

  const resetForm = () => {
    setPatient({
      age: "",
      weight: "",
      gender: "male",
      drugName: ""
    });
    setShowResults(false);
    setPrescription(null);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView className="flex-1 px-4 pt-4">
          <View className="mb-6">
            <Text className="text-2xl font-bold text-primary">New Prescription</Text>
            <Text className="text-muted-foreground">
              Enter patient details to generate a prescription
            </Text>
          </View>

          {!showResults ? (
            <View className="bg-white rounded-xl shadow-sm p-4 border border-muted">
              <View className="space-y-4">
                {/* Drug Name */}
                <View>
                  <Text className="text-foreground font-medium mb-2 ml-1">
                    Medication Name
                  </Text>
                  <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted">
                    <View className="p-3 pl-4">
                      <Ionicons
                        name="medkit-outline"
                        size={22}
                        color="hsl(200, 70%, 40%)"
                      />
                    </View>
                    <TextInput
                      className="flex-1 p-4 pl-2 text-foreground"
                      placeholder="Enter medication name"
                      value={patient.drugName}
                      onChangeText={(text) => setPatient({ ...patient, drugName: text })}
                    />
                  </View>
                </View>

                {/* Patient Age */}
                <View>
                  <Text className="text-foreground font-medium mb-2 ml-1">
                    Patient Age (years)
                  </Text>
                  <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted">
                    <View className="p-3 pl-4">
                      <Ionicons
                        name="calendar-outline"
                        size={22}
                        color="hsl(200, 70%, 40%)"
                      />
                    </View>
                    <TextInput
                      className="flex-1 p-4 pl-2 text-foreground"
                      placeholder="Enter age"
                      keyboardType="numeric"
                      value={patient.age}
                      onChangeText={(text) => setPatient({ ...patient, age: text })}
                    />
                  </View>
                </View>

                {/* Patient Weight */}
                <View>
                  <Text className="text-foreground font-medium mb-2 ml-1">
                    Patient Weight (kg)
                  </Text>
                  <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted">
                    <View className="p-3 pl-4">
                      <Ionicons
                        name="fitness-outline"
                        size={22}
                        color="hsl(200, 70%, 40%)"
                      />
                    </View>
                    <TextInput
                      className="flex-1 p-4 pl-2 text-foreground"
                      placeholder="Enter weight"
                      keyboardType="numeric"
                      value={patient.weight}
                      onChangeText={(text) => setPatient({ ...patient, weight: text })}
                    />
                  </View>
                </View>

                {/* Patient Gender */}
                <View>
                  <Text className="text-foreground font-medium mb-2 ml-1">
                    Patient Gender
                  </Text>
                  <View className="flex-row space-x-4">
                    <TouchableOpacity
                      className={`flex-1 flex-row items-center justify-center p-3 rounded-xl border ${
                        patient.gender === "male"
                          ? "bg-primary border-primary"
                          : "bg-muted border-muted"
                      }`}
                      onPress={() => handleGenderSelect("male")}
                    >
                      <Ionicons
                        name="male-outline"
                        size={22}
                        color={patient.gender === "male" ? "white" : "hsl(200, 70%, 40%)"}
                      />
                      <Text
                        className={`ml-2 font-medium ${
                          patient.gender === "male" ? "text-white" : "text-foreground"
                        }`}
                      >
                        Male
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      className={`flex-1 flex-row items-center justify-center p-3 rounded-xl border ${
                        patient.gender === "female"
                          ? "bg-primary border-primary"
                          : "bg-muted border-muted"
                      }`}
                      onPress={() => handleGenderSelect("female")}
                    >
                      <Ionicons
                        name="female-outline"
                        size={22}
                        color={patient.gender === "female" ? "white" : "hsl(200, 70%, 40%)"}
                      />
                      <Text
                        className={`ml-2 font-medium ${
                          patient.gender === "female" ? "text-white" : "text-foreground"
                        }`}
                      >
                        Female
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Generate Button */}
                <TouchableOpacity
                  className="bg-primary py-4 rounded-xl mt-4"
                  onPress={handleCreatePrescription}
                >
                  <View className="flex-row justify-center items-center">
                    <Text className="text-white text-center font-semibold mr-2">
                      Generate Prescription
                    </Text>
                    <Ionicons name="document-text" size={20} color="white" />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View className="bg-white rounded-xl shadow-sm p-4 border border-muted mb-6">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-xl font-bold text-primary">Prescription Details</Text>
                <TouchableOpacity
                  className="bg-muted p-2 rounded-full"
                  onPress={resetForm}
                >
                  <Ionicons name="close" size={20} color="hsl(200, 70%, 40%)" />
                </TouchableOpacity>
              </View>

              <View className="mb-2 pb-2 border-b border-muted">
                <Text className="text-muted-foreground text-xs">PATIENT INFORMATION</Text>
                <View className="flex-row mt-1">
                  <View className="mr-4">
                    <Text className="text-foreground">Age: {patient.age} years</Text>
                  </View>
                  <View className="mr-4">
                    <Text className="text-foreground">Weight: {patient.weight} kg</Text>
                  </View>
                  <View>
                    <Text className="text-foreground capitalize">Gender: {patient.gender}</Text>
                  </View>
                </View>
              </View>

              {prescription && (
                <>
                  <View className="space-y-3 mt-2">
                    <View>
                      <Text className="text-primary font-bold text-lg">{prescription.drugName}</Text>
                      <Text className="text-muted-foreground">{prescription.dosageForm}</Text>
                    </View>

                    <View>
                      <Text className="text-foreground font-medium">Uses</Text>
                      <Text className="text-muted-foreground">{prescription.uses}</Text>
                    </View>

                    <View>
                      <Text className="text-foreground font-medium">Dose and Duration</Text>
                      <Text className="text-primary font-semibold">{prescription.doseAndDuration}</Text>
                    </View>

                    <View>
                      <Text className="text-foreground font-medium">Contraindications</Text>
                      <Text className="text-muted-foreground">{prescription.contraindications}</Text>
                    </View>

                    <View>
                      <Text className="text-foreground font-medium">Side Effects</Text>
                      <Text className="text-muted-foreground">{prescription.sideEffects}</Text>
                    </View>

                    <View>
                      <Text className="text-foreground font-medium">Patient Instructions</Text>
                      <Text className="text-muted-foreground">{prescription.patientInstructions}</Text>
                    </View>

                    <View className="flex-row mt-2">
                      <View className="flex-1 bg-muted/50 rounded-lg p-3 mr-2">
                        <Text className="text-foreground font-medium">Pregnancy</Text>
                        <Text className="text-muted-foreground text-sm">{prescription.pregnancySafety}</Text>
                      </View>
                      <View className="flex-1 bg-muted/50 rounded-lg p-3">
                        <Text className="text-foreground font-medium">Breastfeeding</Text>
                        <Text className="text-muted-foreground text-sm">{prescription.breastfeedingSafety}</Text>
                      </View>
                    </View>

                    <View className="bg-primary/10 p-3 rounded-lg">
                      <Text className="text-foreground font-semibold">Caution</Text>
                      <Text className="text-primary">{prescription.caution}</Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    className="bg-primary py-4 rounded-xl mt-6"
                    onPress={() => {
                      // Here you could save or print the prescription
                      console.log("Save prescription");
                    }}
                  >
                    <View className="flex-row justify-center items-center">
                      <Text className="text-white text-center font-semibold mr-2">
                        Save Prescription
                      </Text>
                      <Ionicons name="save" size={20} color="white" />
                    </View>
                  </TouchableOpacity>
                </>
              )}
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}