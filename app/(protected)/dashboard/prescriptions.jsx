import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";

export default function Prescriptions() {
  const [patient, setPatient] = useState({
    age: "",
    weight: "",
    gender: "male", // Default value
    drugName: "",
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
      patientInstructions:
        "Take with food. Complete the full course even if feeling better.",
      pregnancySafety: "Category B - No evidence of risk",
      breastfeedingSafety: "Compatible with breastfeeding",
      caution:
        "May cause dizziness. Avoid driving or operating machinery until effects are known.",
    });
    setShowResults(true);
  };

  const resetForm = () => {
    setPatient({
      age: "",
      weight: "",
      gender: "male",
      drugName: "",
    });
    setShowResults(false);
    setPrescription(null);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          className="flex-1 px-5 pt-12 pb-8"
          showsVerticalScrollIndicator={false}
        >
          <View className="mb-8">
            <Text className="text-3xl font-bold text-primary mb-2">
              New Prescription
            </Text>
            <Text className="text-muted-foreground text-base">
              Enter patient details to generate a prescription
            </Text>
          </View>

          {!showResults ? (
            <View className="bg-white rounded-2xl shadow-md p-6 border border-muted">
              <View className="space-y-6">
                {/* Drug Name */}
                <View className="mb-3">
                  <Text className="text-foreground font-medium mb-3 ml-1 text-base">
                    Medication Name
                  </Text>
                  <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted shadow-sm">
                    <View className="p-4 pl-5 bg-primary/5">
                      <Ionicons
                        name="medkit-outline"
                        size={24}
                        color="hsl(200, 70%, 40%)"
                      />
                    </View>
                    <TextInput
                      className="flex-1 p-4 pl-3 text-foreground text-base"
                      placeholder="Enter medication name"
                      value={patient.drugName}
                      onChangeText={(text) =>
                        setPatient({ ...patient, drugName: text })
                      }
                    />
                  </View>
                </View>

                {/* Patient Age */}
                <View className="mb-3">
                  <Text className="text-foreground font-medium mb-3 ml-1 text-base">
                    Patient Age (years)
                  </Text>
                  <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted shadow-sm">
                    <View className="p-4 pl-5 bg-primary/5">
                      <Ionicons
                        name="calendar-outline"
                        size={24}
                        color="hsl(200, 70%, 40%)"
                      />
                    </View>
                    <TextInput
                      className="flex-1 p-4 pl-3 text-foreground text-base"
                      placeholder="Enter age"
                      keyboardType="numeric"
                      value={patient.age}
                      onChangeText={(text) =>
                        setPatient({ ...patient, age: text })
                      }
                    />
                  </View>
                </View>

                {/* Patient Weight */}
                <View className="mb-3">
                  <Text className="text-foreground font-medium mb-3 ml-1 text-base">
                    Patient Weight (kg)
                  </Text>
                  <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted shadow-sm">
                    <View className="p-4 pl-5 bg-primary/5">
                      <Ionicons
                        name="fitness-outline"
                        size={24}
                        color="hsl(200, 70%, 40%)"
                      />
                    </View>
                    <TextInput
                      className="flex-1 p-4 pl-3 text-foreground text-base"
                      placeholder="Enter weight"
                      keyboardType="numeric"
                      value={patient.weight}
                      onChangeText={(text) =>
                        setPatient({ ...patient, weight: text })
                      }
                    />
                  </View>
                </View>

                {/* Patient Gender */}
                <View className="mb-3">
                  <Text className="text-foreground font-medium mb-3 ml-1 text-base">
                    Patient Gender
                  </Text>
                  <View className="flex-row space-x-5">
                    <TouchableOpacity
                      className={`flex-1 flex-row items-center justify-center p-4 rounded-xl border shadow-sm me-3 ${
                        patient.gender === "male"
                          ? "bg-primary border-primary"
                          : "bg-muted border-muted"
                      }`}
                      onPress={() => handleGenderSelect("male")}
                    >
                      <Ionicons
                        name="male-outline"
                        size={24}
                        color={
                          patient.gender === "male"
                            ? "white"
                            : "hsl(200, 70%, 40%)"
                        }
                      />
                      <Text
                        className={`ml-3 font-medium text-base ${
                          patient.gender === "male"
                            ? "text-white"
                            : "text-foreground"
                        }`}
                      >
                        Male
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      className={`flex-1 flex-row items-center justify-center p-4 rounded-xl border shadow-sm ms-3 ${
                        patient.gender === "female"
                          ? "bg-primary border-primary"
                          : "bg-muted border-muted"
                      }`}
                      onPress={() => handleGenderSelect("female")}
                    >
                      <Ionicons
                        name="female-outline"
                        size={24}
                        color={
                          patient.gender === "female"
                            ? "white"
                            : "hsl(200, 70%, 40%)"
                        }
                      />
                      <Text
                        className={`ml-3 font-medium text-base ${
                          patient.gender === "female"
                            ? "text-white"
                            : "text-foreground"
                        }`}
                      >
                        Female
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Generate Button */}
                <TouchableOpacity
                  className="py-5 rounded-xl bg-primary mt-6"
                  onPress={handleCreatePrescription}
                >
                  <View className="flex-row justify-center items-center rounde-xl">
                    <Text className="text-white text-center font-bold text-lg mr-2">
                      Generate Prescription
                    </Text>
                    <Ionicons name="document-text" size={22} color="white" />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View className="bg-white rounded-2xl shadow-md p-6 border border-muted mb-6">
              {/* Prescription Header */}

              <View className="flex-row justify-between items-center bg-primary p-5 rounded-xl mb-6">
                <View>
                  <Text className="text-white/80 text-sm font-medium">
                    PRESCRIPTION
                  </Text>
                  <Text className="text-white text-xl font-bold mt-1">
                    {prescription?.drugName || "Medication"}
                  </Text>
                </View>
                <TouchableOpacity
                  className="bg-white/20 p-3 rounded-full"
                  onPress={resetForm}
                >
                  <Ionicons name="close" size={20} color="white" />
                </TouchableOpacity>
              </View>

              <View className="mb-5 pb-4 border-b border-muted">
                <Text className="text-muted-foreground text-xs font-medium mb-2">
                  PATIENT INFORMATION
                </Text>
                <View className="bg-muted/30 rounded-xl p-4 flex-row justify-between">
                  <View className="items-center">
                    <Ionicons
                      name="calendar"
                      size={20}
                      color="hsl(200, 70%, 40%)"
                    />
                    <Text className="text-foreground font-medium mt-2">
                      {patient.age} years
                    </Text>
                    <Text className="text-xs text-muted-foreground mt-1">
                      Age
                    </Text>
                  </View>
                  <View className="items-center">
                    <Ionicons
                      name="fitness"
                      size={20}
                      color="hsl(200, 70%, 40%)"
                    />
                    <Text className="text-foreground font-medium mt-2">
                      {patient.weight} kg
                    </Text>
                    <Text className="text-xs text-muted-foreground mt-1">
                      Weight
                    </Text>
                  </View>
                  <View className="items-center">
                    <Ionicons
                      name={patient.gender === "male" ? "male" : "female"}
                      size={20}
                      color="hsl(200, 70%, 40%)"
                    />
                    <Text className="text-foreground font-medium mt-2 capitalize">
                      {patient.gender}
                    </Text>
                    <Text className="text-xs text-muted-foreground mt-1">
                      Gender
                    </Text>
                  </View>
                </View>
              </View>

              {prescription && (
                <View className="space-y-5">
                  <View className="mb-6">
                    <View className="flex-row items-center mb-2">
                      <Ionicons
                        name="medical"
                        size={18}
                        color="hsl(200, 70%, 40%)"
                      />
                      <Text className="text-foreground font-bold ml-2 text-base">
                        Medication
                      </Text>
                    </View>
                    <View className="bg-primary/5 p-4 rounded-lg">
                      <Text className="text-primary font-bold text-lg">
                        {prescription.drugName}
                      </Text>
                      <Text className="text-muted-foreground mt-1">
                        {prescription.dosageForm}
                      </Text>
                    </View>
                  </View>

                  <View className="mb-6">
                    <View className="flex-row items-center mb-2">
                      <Ionicons
                        name="information-circle"
                        size={18}
                        color="hsl(200, 70%, 40%)"
                      />
                      <Text className="text-foreground font-bold ml-2 text-base">
                        Uses
                      </Text>
                    </View>
                    <Text className="text-muted-foreground px-1 leading-5">
                      {prescription.uses}
                    </Text>
                  </View>

                  <View className="mb-6">
                    <View className="flex-row items-center mb-2">
                      <Ionicons
                        name="time"
                        size={18}
                        color="hsl(200, 70%, 40%)"
                      />
                      <Text className="text-foreground font-bold ml-2 text-base">
                        Dose and Duration
                      </Text>
                    </View>
                    <View className="bg-primary/10 p-4 rounded-lg">
                      <Text className="text-primary font-semibold text-base">
                        {prescription.doseAndDuration}
                      </Text>
                    </View>
                  </View>

                  <View className="mb-6">
                    <View className="flex-row items-center mb-2">
                      <Ionicons
                        name="alert-circle"
                        size={18}
                        color="hsl(200, 70%, 40%)"
                      />
                      <Text className="text-foreground font-bold ml-2 text-base">
                        Contra-indications
                      </Text>
                    </View>
                    <Text className="text-muted-foreground px-1 leading-5">
                      {prescription.contraindications}
                    </Text>
                  </View>

                  <View className="mb-6">
                    <View className="flex-row items-center mb-2">
                      <Ionicons
                        name="warning"
                        size={18}
                        color="hsl(200, 70%, 40%)"
                      />
                      <Text className="text-foreground font-bold ml-2 text-base">
                        Side Effects
                      </Text>
                    </View>
                    <Text className="text-muted-foreground px-1 leading-5">
                      {prescription.sideEffects}
                    </Text>
                  </View>

                  <View className="mb-3">
                    <View className="flex-row items-center mb-2">
                      <Ionicons
                        name="list"
                        size={18}
                        color="hsl(200, 70%, 40%)"
                      />
                      <Text className="text-foreground font-bold ml-2 text-base">
                        Patient Instructions
                      </Text>
                    </View>
                    <Text className="text-muted-foreground px-1 leading-5">
                      {prescription.patientInstructions}
                    </Text>
                  </View>

                  <View className="flex-row mt-4 space-x-4">
                    <View className="flex-1 bg-muted/30 rounded-xl p-4">
                      <View className="flex-row items-center mb-2">
                        <Ionicons
                          name="woman"
                          size={18}
                          color="hsl(200, 70%, 40%)"
                        />
                        <Text className="text-foreground font-bold ml-2">
                          Pregnancy
                        </Text>
                      </View>
                      <Text className="text-muted-foreground text-sm leading-5">
                        {prescription.pregnancySafety}
                      </Text>
                    </View>
                    <View className="flex-1 bg-muted/30 rounded-xl p-4">
                      <View className="flex-row items-center mb-2">
                        <Ionicons
                          name="water"
                          size={18}
                          color="hsl(200, 70%, 40%)"
                        />
                        <Text className="text-foreground font-bold ml-2">
                          Breastfeeding
                        </Text>
                      </View>
                      <Text className="text-muted-foreground text-sm leading-5">
                        {prescription.breastfeedingSafety}
                      </Text>
                    </View>
                  </View>

                  <View className="bg-primary/10 p-4 rounded-xl mt-6">
                    <View className="flex-row items-center mb-2">
                      <Ionicons
                        name="alert"
                        size={18}
                        color="hsl(350, 90%, 50%)"
                      />
                      <Text className="text-foreground font-bold ml-2 text-base">
                        Caution
                      </Text>
                    </View>
                    <Text className="text-primary leading-5">
                      {prescription.caution}
                    </Text>
                  </View>

                  {/* Action Buttons */}
                  <View className="flex-row space-x-3 mt-2 mb-6">
                    <TouchableOpacity
                      className="flex-1 bg-primary py-4 rounded-xl mt-2 shadow-sm me-3"
                      onPress={() => {
                        console.log("Save prescription");
                      }}
                    >
                      <View className="flex-row justify-center items-center">
                        <Text className="text-white text-center font-semibold mr-2">
                          Save
                        </Text>
                        <Ionicons name="save" size={20} color="white" />
                      </View>
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-1 bg-muted py-4 rounded-xl mt-2 shadow-sm ms-3">
                      <View className="flex-row justify-center items-center">
                        <Text className="text-foreground text-center font-semibold mr-2">
                          Print
                        </Text>
                        <Ionicons name="print" size={20} color="#374151" />
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
