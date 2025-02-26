import React from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function References() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <StatusBar style="dark"/>
      <ScrollView className="flex-1 px-4 pt-12">
        <View className="mb-6">
          <Text className="text-3xl font-bold text-primary">References</Text>
          <Text className="text-muted-foreground">
            Practical guides for dispensing medicine
          </Text>
        </View>

        <Link href="/dashboard/references/abbreviations" asChild>
          <TouchableOpacity className="flex-row items-center bg-white p-4 rounded-xl shadow-sm border border-muted mb-3">
            <View className="bg-primary/10 p-3 rounded-full mr-3">
              <Ionicons name="list" size={22} color="hsl(200, 70%, 40%)" />
            </View>
            <View className="flex-1">
              <Text className="text-foreground font-semibold text-lg">Medical Abbreviations</Text>
              <Text className="text-muted-foreground">Common medical and pharmacy abbreviations</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>
        </Link>

        <Link href="/dashboard/references/prescribing" asChild>
          <TouchableOpacity className="flex-row items-center bg-white p-4 rounded-xl shadow-sm border border-muted mb-3">
            <View className="bg-secondary/10 p-3 rounded-full mr-3">
              <Ionicons name="document-text" size={22} color="hsl(150, 50%, 40%)" />
            </View>
            <View className="flex-1">
              <Text className="text-foreground font-semibold text-lg">Good Prescribing Practice</Text>
              <Text className="text-muted-foreground">Guidelines for optimal prescription writing</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>
        </Link>

        <Link href="/dashboard/references/monographs" asChild>
          <TouchableOpacity className="flex-row items-center bg-white p-4 rounded-xl shadow-sm border border-muted mb-3">
            <View className="bg-accent/10 p-3 rounded-full mr-3">
              <Ionicons name="book" size={22} color="hsl(180, 70%, 45%)" />
            </View>
            <View className="flex-1">
              <Text className="text-foreground font-semibold text-lg">Monographs</Text>
              <Text className="text-muted-foreground">Detailed information on medications</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>
        </Link>

        <View className="bg-muted/30 p-4 rounded-xl mt-4">
          <View className="flex-row items-center mb-2">
            <Ionicons name="information-circle" size={20} color="hsl(200, 70%, 40%)" />
            <Text className="ml-2 text-foreground font-semibold">Important Note</Text>
          </View>
          <Text className="text-muted-foreground text-sm">
            All references are based on the Uganda Clinical Guidelines and Practical Guide for Dispensing. 
            Always consult official documents for the most up-to-date information.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}