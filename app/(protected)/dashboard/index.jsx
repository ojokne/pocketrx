import React from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { useAuth } from "../../../context/auth";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";

export default function Dashboard() {
  const { user } = useAuth();
  const currentTime = new Date().getHours();

  // Determine greeting based on time of day
  const greeting =
    currentTime < 12
      ? "Good Morning"
      : currentTime < 17
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <SafeAreaView className="flex-1 bg-background">
      <StatusBar style="light" />
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header with gradient */}
        <LinearGradient
          colors={["hsl(200, 70%, 40%)", "hsl(200, 70%, 30%)"]}
          className="px-5 pt-12 pb-8 rounded-b-3xl shadow-md"
        >
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-white text-3xl font-bold mb-1">
                {greeting},
              </Text>
              <Text className="text-white text">
                {user?.fullName || "Pharmacist"}
              </Text>
            </View>
            <TouchableOpacity className="bg-white/20 p-2 rounded-full">
              <Ionicons name="notifications-outline" size={24} color="white" />
            </TouchableOpacity>
          </View>

          {/* Stats cards */}
          <View className="flex-row mt-6 space-x-4">
            <View className="bg-white/20 flex-1 rounded-xl p-3 me-3">
              <View className="flex-row items-center">
                <View className="bg-white/30 p-2 rounded-lg mr-3">
                  <Ionicons name="document-text" size={18} color="white" />
                </View>
                <View>
                  <Text className="text-white text-xs opacity-80">Today's</Text>
                  <Text className="text-white font-bold">Prescriptions</Text>
                </View>
              </View>
              <Text className="text-white text-xl font-bold mt-2">0</Text>
            </View>

            <View className="bg-white/20 flex-1 rounded-xl p-3 ms-3">
              <View className="flex-row items-center">
                <View className="bg-white/30 p-2 rounded-lg mr-3">
                  <Ionicons name="people" size={18} color="white" />
                </View>
                <View>
                  <Text className="text-white text-xs opacity-80">
                    This Week
                  </Text>
                  <Text className="text-white font-bold">Patients</Text>
                </View>
              </View>
              <Text className="text-white text-xl font-bold mt-2">0</Text>
            </View>
          </View>
        </LinearGradient>

        <View className="px-5 -mt-5">
          {/* Quick Actions */}
          <View className="bg-white rounded-xl shadow-md p-5 border border-muted mb-6">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-bold text-foreground">
                Quick Actions
              </Text>
              <View className="bg-primary/10 p-1 rounded-md">
                <Ionicons name="flash" size={18} color="hsl(200, 70%, 40%)" />
              </View>
            </View>

            <View className="flex-row flex-wrap">
              <Link href="/dashboard/prescriptions" asChild>
                <TouchableOpacity className="bg-primary/10 rounded-xl p-4 mr-3 mb-3 w-[47%]">
                  <View className="bg-white p-2 rounded-lg w-12 h-12 items-center justify-center mb-2 shadow-sm">
                    <Ionicons
                      name="document-text-outline"
                      size={24}
                      color="hsl(200, 70%, 40%)"
                    />
                  </View>
                  <Text className="text-primary font-bold">
                    New Prescription
                  </Text>
                  <Text className="text-primary/70 text-xs mt-1">
                    Create a new Rx
                  </Text>
                </TouchableOpacity>
              </Link>

              <Link href="/dashboard/references" asChild>
                <TouchableOpacity className="bg-secondary/10 rounded-xl p-4 mb-3 w-[47%] ">
                  <View className="bg-white p-2 rounded-lg w-12 h-12 items-center justify-center mb-2 shadow-sm">
                    <Ionicons
                      name="book-outline"
                      size={24}
                      color="hsl(150, 50%, 40%)"
                    />
                  </View>
                  <Text className="text-secondary font-bold">
                    Reference Guide
                  </Text>
                  <Text className="text-secondary/70 text-xs mt-1">
                    Access resources
                  </Text>
                </TouchableOpacity>
              </Link>

              <Link href="/dashboard/references/abbreviations" asChild>
                <TouchableOpacity className="bg-accent/10 rounded-xl p-4 mr-3 mb-3 w-[47%]">
                  <View className="bg-white p-2 rounded-lg w-12 h-12 items-center justify-center mb-2 shadow-sm">
                    <Ionicons
                      name="list-outline"
                      size={24}
                      color="hsl(180, 70%, 45%)"
                    />
                  </View>
                  <Text className="text-accent font-bold">Abbreviations</Text>
                  <Text className="text-accent/70 text-xs mt-1">
                    Medical terms
                  </Text>
                </TouchableOpacity>
              </Link>

              <TouchableOpacity className="bg-primary/5 rounded-xl p-4 mb-3 w-[47%]">
                <View className="bg-white p-2 rounded-lg w-12 h-12 items-center justify-center mb-2 shadow-sm">
                  <Ionicons
                    name="analytics-outline"
                    size={24}
                    color="#64748B"
                  />
                </View>
                <Text className="text-muted-foreground font-bold">History</Text>
                <Text className="text-muted-foreground/70 text-xs mt-1">
                  Past prescriptions
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Recent Activity with timeline */}
          <View className="bg-white rounded-xl shadow-md p-5 border border-muted mb-6">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-bold text-foreground">
                Recent Activity
              </Text>
              <View className="bg-secondary/10 p-1 rounded-md">
                <Ionicons name="time" size={18} color="hsl(150, 50%, 40%)" />
              </View>
            </View>

            <View className="border-l-2 border-primary/30 pl-4 py-2 mb-3">
              <View className="bg-primary w-3 h-3 rounded-full absolute -left-[7px] top-2" />
              <Text className="text-xs text-primary font-medium">TODAY</Text>
              <Text className="text-sm text-muted-foreground mt-1">
                Start creating prescriptions to see your activity here
              </Text>
            </View>

            <TouchableOpacity className="flex-row items-center justify-center py-2 mt-2 bg-muted/30 rounded-lg">
              <Text className="text-primary font-medium mr-1">
                View All Activity
              </Text>
              <Ionicons
                name="chevron-forward"
                size={16}
                color="hsl(200, 70%, 40%)"
              />
            </TouchableOpacity>
          </View>

          {/* Drug Information Card */}
          <View className="bg-white rounded-xl shadow-md mb-14 overflow-hidden">
            <LinearGradient
              colors={["hsl(180, 70%, 45%)", "hsl(180, 70%, 35%)"]}
              className="px-4 py-3"
            >
              <View className="flex-row justify-between items-center">
                <Text className="text-white font-bold">Drug of the Day</Text>
                <Ionicons name="information-circle" size={22} color="white" />
              </View>
            </LinearGradient>

            <View className="p-4">
              <Text className="font-bold text-foreground text-lg">
                Paracetamol
              </Text>
              <Text className="text-muted-foreground mb-2">
                Analgesic & Antipyretic
              </Text>

              <View className="flex-row items-center mt-1 mb-3">
                <Ionicons name="medical" size={16} color="hsl(200, 70%, 40%)" />
                <Text className="text-primary font-medium text-sm ml-2">
                  Standard dose: 500-1000mg every 4-6 hours
                </Text>
              </View>

              <TouchableOpacity className="flex-row items-center">
                <Text className="text-accent font-semibold">
                  View Full Monograph
                </Text>
                <Ionicons
                  name="arrow-forward"
                  size={16}
                  color="hsl(180, 70%, 45%)"
                  className="ml-1"
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
