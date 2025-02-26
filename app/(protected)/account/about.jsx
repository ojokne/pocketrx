import React from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Linking,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";

export default function About() {
  const router = useRouter();
  const appVersion = "1.0.0";

  const handleLinkPress = (url) => {
    Linking.openURL(url);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
        <StatusBar style="light"/>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header Banner */}
        <LinearGradient
          colors={["hsl(200, 70%, 40%)", "hsl(200, 70%, 30%)"]}
          className="px-5 pt-12 pb-6 shadow-md"
        >
          <View className="flex-row items-center">
            <TouchableOpacity
              className="bg-white/20 p-3 rounded-full"
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            <View className="mx-4">
              <Text className="text-white font-bold text-lg">
                About PocketRx
              </Text>
              <Text className="text-white/80 mt-1">
                Your pocket pharmacy assistant
              </Text>
            </View>
          </View>
        </LinearGradient>

        <View className="px-5 py-6">
          {/* App Logo and Intro */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6 items-center">
            <Image
              source={require("../../../assets/images/logo.png")}
              className="h-24 w-24 mb-4"
              resizeMode="contain"
            />
            <Text className="text-xl font-bold text-foreground mb-2">
              PocketRx
            </Text>
            <Text className="text-muted-foreground text-center mb-3">
              Empowering pharmacists with a complete mobile pharmacy management
              solution
            </Text>
            <View className="bg-muted/50 py-1 px-3 rounded-full">
              <Text className="text-muted-foreground text-sm">
                Version {appVersion}
              </Text>
            </View>
          </View>

          {/* Our Mission */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons name="compass" size={20} color="hsl(200, 70%, 40%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Our Mission
              </Text>
            </View>

            <Text className="text-muted-foreground">
              PocketRx is dedicated to transforming pharmacy practice by
              providing cutting-edge mobile tools that enhance medication
              safety, streamline workflows, and improve patient care. We believe
              that by empowering pharmacists with modern technology, we can
              contribute to better healthcare outcomes and increased
              professional satisfaction.
            </Text>
          </View>

          {/* Key Features */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons name="star" size={20} color="hsl(200, 70%, 40%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Key Features
              </Text>
            </View>

            <View className="space-y-4">
              <View className="flex-row justify-center items-center mb-6">
                <View className="bg-primary/5 p-2 rounded-full mr-3 mt-1">
                  <Ionicons
                    name="medical"
                    size={18}
                    color="hsl(200, 70%, 40%)"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-foreground font-medium">
                    Prescription Management
                  </Text>
                  <Text className="text-muted-foreground">
                    Create, verify, and track prescriptions securely from your
                    mobile device
                  </Text>
                </View>
              </View>

              <View className="flex-row justify-center items-center mb-6">
                <View className="bg-primary/5 p-2 rounded-full mr-3 mt-1">
                  <Ionicons
                    name="library"
                    size={18}
                    color="hsl(200, 70%, 40%)"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-foreground font-medium">
                    Drug Information
                  </Text>
                  <Text className="text-muted-foreground">
                    Access comprehensive medication databases, interactions, and
                    clinical references
                  </Text>
                </View>
              </View>

              <View className="flex-row justify-center items-center mb-6">
                <View className="bg-primary/5 p-2 rounded-full mr-3 mt-1">
                  <Ionicons
                    name="calculator"
                    size={18}
                    color="hsl(200, 70%, 40%)"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-foreground font-medium">
                    Clinical Calculators
                  </Text>
                  <Text className="text-muted-foreground">
                    Perform dose calculations, creatinine clearance, BMI, and
                    other clinical calculations
                  </Text>
                </View>
              </View>

              <View className="flex-row justify-center items-center mb-6">
                <View className="bg-primary/5 p-2 rounded-full mr-3 mt-1">
                  <Ionicons
                    name="people"
                    size={18}
                    color="hsl(200, 70%, 40%)"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-foreground font-medium">
                    Patient Management
                  </Text>
                  <Text className="text-muted-foreground">
                    Maintain patient profiles, medication histories, and
                    follow-up records
                  </Text>
                </View>
              </View>

              <View className="flex-row justify-center items-center mb-6">
                <View className="bg-primary/5 p-2 rounded-full mr-3 mt-1">
                  <Ionicons
                    name="notifications"
                    size={18}
                    color="hsl(200, 70%, 40%)"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-foreground font-medium">
                    Alerts & Reminders
                  </Text>
                  <Text className="text-muted-foreground">
                    Stay informed about drug interactions, allergies, and
                    follow-up requirements
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Technology Stack */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-secondary/10 p-2 rounded-md">
                <Ionicons
                  name="code-slash"
                  size={20}
                  color="hsl(150, 50%, 40%)"
                />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Built With
              </Text>
            </View>

            <View className="flex-row flex-wrap justify-start">
              <View className="bg-muted/50 py-2 px-3 rounded-lg m-1">
                <Text className="text-foreground">React Native</Text>
              </View>
              <View className="bg-muted/50 py-2 px-3 rounded-lg m-1">
                <Text className="text-foreground">Expo</Text>
              </View>
              <View className="bg-muted/50 py-2 px-3 rounded-lg m-1">
                <Text className="text-foreground">TailwindCSS</Text>
              </View>
              <View className="bg-muted/50 py-2 px-3 rounded-lg m-1">
                <Text className="text-foreground">Node.js</Text>
              </View>
              <View className="bg-muted/50 py-2 px-3 rounded-lg m-1">
                <Text className="text-foreground">Firebase</Text>
              </View>
            </View>
          </View>

          {/* Our Team */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-accent/10 p-2 rounded-md">
                <Ionicons name="people" size={20} color="hsl(180, 70%, 45%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Our Team
              </Text>
            </View>

            <Text className="text-muted-foreground mb-4">
              PocketRx is developed by a dedicated team of pharmacists,
              developers, and healthcare professionals committed to advancing
              pharmacy practice through technology.
            </Text>

            <View className="flex-column  mb-2">
              <View className=" flex-row items-center mb-6">
                <View className="bg-primary/10 p-3 rounded-full mb-2 me-6">
                  <Ionicons
                    name="person"
                    size={12}
                    color="hsl(200, 70%, 40%)"
                  />
                </View>
                <View>
                  <Text className="text-foreground font-medium">
                    Dr. Okello Allan Mugisha
                  </Text>
                  <Text className="text-muted-foreground text-xs">
                    Clinical Lead
                  </Text>
                </View>
              </View>

              <View className=" flex-row items-center">
                <View className="bg-primary/10 p-3 rounded-full mb-2 me-6">
                  <Ionicons
                    name="person"
                    size={12}
                    color="hsl(200, 70%, 40%)"
                  />
                </View>
                <View>
                  <Text className="text-foreground font-medium">
                    Ojok Emmanuel Nsubuga
                  </Text>
                  <Text className="text-muted-foreground text-xs">
                    Clinical Lead
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Credentials Section */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons
                  name="shield-checkmark"
                  size={20}
                  color="hsl(200, 70%, 40%)"
                />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Credentials
              </Text>
            </View>

            <View className="space-y-3">
              <View className="flex-row items-center mb-3">
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color="hsl(150, 50%, 40%)"
                />
                <Text className="ml-2 text-muted-foreground">
                  HIPAA Compliant
                </Text>
              </View>

              <View className="flex-row items-center mb-3">
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color="hsl(150, 50%, 40%)"
                />
                <Text className="ml-2 text-muted-foreground">
                  ISO 27001 Certified
                </Text>
              </View>

              <View className="flex-row items-center mb-3">
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color="hsl(150, 50%, 40%)"
                />
                <Text className="ml-2 text-muted-foreground">
                  Uganda Pharmacy Council Approved
                </Text>
              </View>

              <View className="flex-row items-center">
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color="hsl(150, 50%, 40%)"
                />
                <Text className="ml-2 text-muted-foreground">
                  End-to-End Encrypted
                </Text>
              </View>
            </View>
          </View>

          {/* Connect With Us */}
          <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
            <View className="flex-row items-center mb-4">
              <View className="bg-primary/10 p-2 rounded-md">
                <Ionicons name="globe" size={20} color="hsl(200, 70%, 40%)" />
              </View>
              <Text className="ml-3 text-foreground font-bold text-base">
                Connect With Us
              </Text>
            </View>

            <View className="flex-row justify-around">
              <TouchableOpacity
                className="items-center"
                onPress={() => handleLinkPress("https://www.pocketrx.com")}
              >
                <View className="bg-primary/10 p-3 rounded-full mb-2">
                  <Ionicons
                    name="globe-outline"
                    size={22}
                    color="hsl(200, 70%, 40%)"
                  />
                </View>
                <Text className="text-foreground text-sm">Website</Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="items-center"
                onPress={() => handleLinkPress("https://twitter.com/pocketrx")}
              >
                <View className="bg-primary/10 p-3 rounded-full mb-2">
                  <Ionicons
                    name="logo-twitter"
                    size={22}
                    color="hsl(200, 70%, 40%)"
                  />
                </View>
                <Text className="text-foreground text-sm">Twitter</Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="items-center"
                onPress={() =>
                  handleLinkPress("https://linkedin.com/company/pocketrx")
                }
              >
                <View className="bg-primary/10 p-3 rounded-full mb-2">
                  <Ionicons
                    name="logo-linkedin"
                    size={22}
                    color="hsl(200, 70%, 40%)"
                  />
                </View>
                <Text className="text-foreground text-sm">LinkedIn</Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="items-center"
                onPress={() => handleLinkPress("mailto:info@pocketrx.com")}
              >
                <View className="bg-primary/10 p-3 rounded-full mb-2">
                  <Ionicons
                    name="mail-outline"
                    size={22}
                    color="hsl(200, 70%, 40%)"
                  />
                </View>
                <Text className="text-foreground text-sm">Email</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Copyright */}
          <View className="items-center my-4">
            <Text className="text-muted-foreground text-sm">
              © 2025 PocketRx. All rights reserved.
            </Text>
            <Text className="text-muted-foreground text-xs mt-1">
              Made with ♥ in Kampala, Uganda
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
