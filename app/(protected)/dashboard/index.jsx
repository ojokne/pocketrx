import React from "react";
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from "react-native";
import { useAuth } from "../../../context/auth";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1 px-4 pt-4">
        <View className="mb-6">
          <Text className="text-2xl font-bold text-foreground">
            Welcome, {user?.fullName || "Pharmacist"}
          </Text>
          <Text className="text-muted-foreground">
            Your pocket pharmacist companion
          </Text>
        </View>

        <View className="bg-white rounded-xl shadow-sm mb-6 p-4 border border-muted">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-bold text-foreground">Quick Actions</Text>
            <Ionicons name="flash-outline" size={20} color="hsl(200, 70%, 40%)" />
          </View>
          
          <View className="flex-row flex-wrap">
            <Link href="/dashboard/prescriptions" asChild>
              <TouchableOpacity className="bg-primary/10 rounded-xl p-4 mr-2 mb-2 w-[48%]">
                <Ionicons name="document-text-outline" size={24} color="hsl(200, 70%, 40%)" />
                <Text className="text-primary font-medium mt-2">New Prescription</Text>
              </TouchableOpacity>
            </Link>
            
            <Link href="/dashboard/references" asChild>
              <TouchableOpacity className="bg-secondary/10 rounded-xl p-4 mb-2 w-[48%]">
                <Ionicons name="book-outline" size={24} color="hsl(150, 50%, 40%)" />
                <Text className="text-secondary font-medium mt-2">Reference Guide</Text>
              </TouchableOpacity>
            </Link>
            
            <Link href="/dashboard/references/abbreviations" asChild>
              <TouchableOpacity className="bg-accent/10 rounded-xl p-4 mr-2 mb-2 w-[48%]">
                <Ionicons name="list-outline" size={24} color="hsl(180, 70%, 45%)" />
                <Text className="text-accent font-medium mt-2">Abbreviations</Text>
              </TouchableOpacity>
            </Link>
            
            <TouchableOpacity className="bg-muted rounded-xl p-4 mb-2 w-[48%]">
              <Ionicons name="analytics-outline" size={24} color="#64748B" />
              <Text className="text-muted-foreground font-medium mt-2">History</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="bg-white rounded-xl shadow-sm p-4 border border-muted mb-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-bold text-foreground">Recent Activity</Text>
            <Ionicons name="time-outline" size={20} color="hsl(200, 70%, 40%)" />
          </View>
          
          <View className="border-l-2 border-primary/20 pl-4 py-2">
            <Text className="text-sm text-muted-foreground">Start creating prescriptions to see your activity here</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}