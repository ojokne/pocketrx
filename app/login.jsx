import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
  Alert,
} from "react-native";
import { Link, Stack, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useAuth } from "../context/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { login } = useAuth();

  const handleLogin = async () => {
    if (email && password) {
      const userData = {
        id: "123",
        email,
        fullName: "Test User",
        role: "pharmacist",
      };

      const success = await login(userData);
      if (success) {
        router.replace("/dashboard");
      }
    } else {
      Alert.alert("Error", "Please enter email and password");
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView className="flex-1 bg-background">
        <StatusBar style="dark" />

        {/* <Stack.Screen
          options={{
            headerTitle: "",
            headerShadowVisible: false,
            headerStyle: { backgroundColor: "transparent" },
            headerLeft: () => (
              <TouchableOpacity
                onPress={() => router.back()}
                className="ml-4 p-2 bg-background rounded-full shadow-sm border border-muted"
              >
                <Ionicons
                  name="arrow-back"
                  size={22}
                  color="hsl(200, 70%, 40%)"
                />
              </TouchableOpacity>
            ),
          }}
        /> */}

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <View className="flex-1 px-6 pt-12">
            {/* Header */}
            <View className="items-center mb-10">
              <View className="p-5 rounded-full">
                <Image
                  source={require("../assets/images/logo.png")}
                  className="w-20 h-20"
                  resizeMode="contain"
                />
              </View>
              <Text className="text-2xl font-bold text-primary">
                Welcome Back
              </Text>
              <Text className="text-muted-foreground text-center mt-2 max-w-xs">
                Sign in to continue
              </Text>
            </View>

            {/* Form */}
            <View className="space-y-6">
              <View className="mb-4">
                <Text className="text-foreground font-medium mb-2 ml-1">
                  Email Address
                </Text>
                <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted shadow-sm">
                  <View className="p-3 pl-4">
                    <Ionicons
                      name="mail-outline"
                      size={22}
                      color="hsl(200, 70%, 40%)"
                    />
                  </View>
                  <TextInput
                    className="flex-1 p-4 pl-2 text-foreground"
                    placeholder="Enter your email"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                  />
                </View>
              </View>

              <View>
                <Text className="text-foreground font-medium mb-2 ml-1">
                  Password
                </Text>
                <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted shadow-sm">
                  <View className="p-3 pl-4">
                    <Ionicons
                      name="lock-closed-outline"
                      size={22}
                      color="hsl(200, 70%, 40%)"
                    />
                  </View>
                  <TextInput
                    className="flex-1 p-4 pl-2 text-foreground pr-12"
                    placeholder="Enter your password"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                  />
                  <TouchableOpacity
                    className="absolute right-4 p-2"
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Ionicons
                      name={showPassword ? "eye-off-outline" : "eye-outline"}
                      size={22}
                      color="#64748B"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <Link href="/forgot-password" asChild>
                <TouchableOpacity className="items-end mt-4">
                  <Text className="text-primary font-medium mr-1">
                    Forgot Password?
                  </Text>
                </TouchableOpacity>
              </Link>

              <TouchableOpacity onPress={handleLogin}>
                <View className="py-4 rounded-xl shadow-md mt-4 bg-primary">
                  <View className="flex-row justify-center items-center">
                    <Text className="text-primary-foreground text-center text-lg font-semibold mr-2">
                      Login
                    </Text>
                    <Ionicons name="arrow-forward" size={22} color="white" />
                  </View>
                </View>
              </TouchableOpacity>

              {/* <View className="flex-row items-center justify-center my-6">
                <View className="flex-1 h-px bg-muted" />
                <Text className="mx-4 text-muted-foreground font-medium">
                  OR
                </Text>
                <View className="flex-1 h-px bg-muted" />
              </View>

              <TouchableOpacity className="py-4 rounded-xl border border-muted bg-background shadow-sm">
                <View className="flex-row justify-center items-center">
                  <Ionicons
                    name="finger-print-outline"
                    size={22}
                    color="hsl(200, 70%, 40%)"
                    className="mr-2"
                  />
                  <Text className="text-foreground text-center font-medium">
                    Login with Biometrics
                  </Text>
                </View>
              </TouchableOpacity> */}
            </View>

            <View className="flex-1" />

            {/* Footer */}
            <View className="items-center mb-8">
              <View className="flex-row items-center">
                <Text className="text-muted-foreground">
                  Don't have an account?{" "}
                </Text>
                <Link href="/signup" asChild>
                  <TouchableOpacity>
                    <Text className="text-primary font-semibold">Sign Up</Text>
                  </TouchableOpacity>
                </Link>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}
