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
  ScrollView,
} from "react-native";
import { Link, Stack, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

export default function SignUp() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  const handleSignUp = () => {
    // Implement your signup logic here
    console.log("Signing up with:", fullName, email, password);
    // Navigate to dashboard or verification screen after successful signup
    // router.replace("/verification");
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView className="flex-1 bg-background">
        <StatusBar style="dark" />

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ flexGrow: 1 }}
          >
            <View className="flex-1 px-6 pt-12 pb-8">
              <View className="items-center mb-8">
                <View className="p-5 rounded-full">
                  <Image
                    source={require("../assets/images/logo.png")}
                    className="w-20 h-20"
                    resizeMode="contain"
                  />
                </View>
                <Text className="text-2xl font-bold text-primary">
                  Create Account
                </Text>
                <Text className="text-muted-foreground text-center mt-2 max-w-xs">
                  Create an account to continue
                </Text>
              </View>

              {/* Form */}
              <View className="space-y-4">
                {/* Full Name */}
                <View className="mb-3">
                  <Text className="text-foreground font-medium mb-2 ml-1">
                    Full Name
                  </Text>
                  <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted shadow-sm">
                    <View className="p-3 pl-4">
                      <Ionicons
                        name="person-outline"
                        size={22}
                        color="hsl(200, 70%, 40%)"
                      />
                    </View>
                    <TextInput
                      className="flex-1 p-4 pl-2 text-foreground"
                      placeholder="Enter your full name"
                      placeholderTextColor="#9CA3AF"
                      autoCapitalize="words"
                      value={fullName}
                      onChangeText={setFullName}
                    />
                  </View>
                </View>

                {/* Email */}
                <View className="mb-3">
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

                {/* Password */}
                <View className="mb-3">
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
                      placeholder="Create a password"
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

                {/* Confirm Password */}
                <View className="mb-3">
                  <Text className="text-foreground font-medium mb-2 ml-1">
                    Confirm Password
                  </Text>
                  <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted shadow-sm">
                    <View className="p-3 pl-4">
                      <Ionicons
                        name="shield-checkmark-outline"
                        size={22}
                        color="hsl(200, 70%, 40%)"
                      />
                    </View>
                    <TextInput
                      className="flex-1 p-4 pl-2 text-foreground pr-12"
                      placeholder="Confirm your password"
                      placeholderTextColor="#9CA3AF"
                      secureTextEntry={!showConfirmPassword}
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                    />
                    <TouchableOpacity
                      className="absolute right-4 p-2"
                      onPress={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      <Ionicons
                        name={
                          showConfirmPassword
                            ? "eye-off-outline"
                            : "eye-outline"
                        }
                        size={22}
                        color="#64748B"
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Terms and Conditions */}
                <View className="flex-row items-center mt-2 ml-1">
                  <Ionicons
                    name="checkbox-outline"
                    size={20}
                    color="hsl(200, 70%, 40%)"
                  />
                  <Text className="ml-2 text-sm text-muted-foreground">
                    I agree to the{" "}
                    <Text className="text-primary font-medium">
                      Terms of Service
                    </Text>{" "}
                    and{" "}
                    <Text className="text-primary font-medium">
                      Privacy Policy
                    </Text>
                  </Text>
                </View>

                {/* Signup Button */}
                <TouchableOpacity onPress={handleSignUp} className="mt-4">
                  <View className="py-4 rounded-xl shadow-md mt-2 bg-primary">
                    <View className="flex-row justify-center items-center">
                      <Text className="text-primary-foreground text-center text-lg font-semibold mr-2">
                        Create Account
                      </Text>
                      <Ionicons name="arrow-forward" size={22} color="white" />
                    </View>
                  </View>
                </TouchableOpacity>
              </View>

              {/* Footer */}
              <View className="items-center mt-8 mb-4">
                <View className="flex-row items-center">
                  <Text className="text-muted-foreground">
                    Already have an account?{" "}
                  </Text>
                  <Link href="/login" asChild>
                    <TouchableOpacity>
                      <Text className="text-primary font-semibold">Login</Text>
                    </TouchableOpacity>
                  </Link>
                </View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}
