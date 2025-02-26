import {
  Text,
  View,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ImageBackground,
} from "react-native";
import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar translucent style="dark" />

      <View className="flex-1 px-6 pt-12">
        {/* Header section at top */}
        <View className="items-center">
          <Image
            source={require("../assets/images/logo.png")}
            className="w-52 h-52 mb-6"
            resizeMode="contain"
          />
          <Text className="text-4xl text-primary mb-3 font-bold">PocketRx</Text>
          <Text className="text-base text-muted-foreground text-center max-w-xs font-medium">
            Your Pocket Pharmacist 
          </Text>
        </View>

        {/* Feature highlights */}
        <View className="mt-10 flex-row justify-center flex-wrap">
          <View className="items-center px-4 py-3 w-1/2">
            <View className="bg-primary/10 p-3 rounded-full mb-2">
              <Ionicons name="medkit" size={24} color="hsl(200, 70%, 40%)" />
            </View>
            <Text className="text-xs text-center font-medium text-foreground">
              Prescription Support
            </Text>
          </View>
          {/* <View className="items-center px-4 py-3 w-1/2">
            <View className="bg-secondary/10 p-3 rounded-full mb-2">
              <Ionicons name="people" size={24} color="hsl(150, 50%, 40%)" />
            </View>
            <Text className="text-xs text-center font-medium text-foreground">
              Patient Management
            </Text>
          </View> */}
        </View>

        {/* Spacer to push buttons to bottom */}
        <View className="flex-1" />

        {/* Buttons at bottom */}
        <View className="w-full space-y-4 mb-8">
          <Link href="/login" asChild className="mb-4">
            <TouchableOpacity className="bg-primary py-4 rounded-xl">
              <View className="flex-row justify-center items-center">
                <Text className="text-primary-foreground text-center text-lg font-bold mr-2">
                  Login
                </Text>
                <Ionicons name="arrow-forward" size={18} color="white" />
              </View>
            </TouchableOpacity>
          </Link>

          <Link href="/signup" asChild>
            <TouchableOpacity className="bg-background py-4 rounded-xl shadow-sm border border-primary">
              <Text className="text-primary text-center text-lg font-bold">
                Sign Up
              </Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Footer section */}
        <View className="items-center mb-8">
          <Text className="text-sm text-muted-foreground font-medium">
            &copy; {new Date().getFullYear()} PocketRx
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
