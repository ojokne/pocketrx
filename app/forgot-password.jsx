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
  Alert
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleResetPassword = () => {
    if (!email.trim()) {
      Alert.alert("Error", "Please enter your email address");
      return;
    }

    setIsSubmitting(true);
    
    // Simulating API call
    setTimeout(() => {
      setIsSubmitting(false);
      Alert.alert(
        "Reset Link Sent",
        "Check your email for instructions to reset your password",
        [
          { 
            text: "OK", 
            onPress: () => router.replace("/login")
          }
        ]
      );
    }, 1500);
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
                <Ionicons name="arrow-back" size={22} color="hsl(200, 70%, 40%)" />
              </TouchableOpacity>
            ),
          }}
        /> */}

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <View className="flex-1 px-6 pt-8">
            {/* Header */}
            <View className="items-center mb-10">
              <View className="p-5 mb-6">
                <Image
                  source={require("../assets/images/logo.png")}
                  className="w-20 h-20"
                  resizeMode="contain"
                />
              </View>
              <Text className="text-2xl font-bold text-primary mb-2">Reset Password</Text>
              <Text className="text-muted-foreground text-center mt-1 max-w-xs">
                Enter your email address and we'll send you a link to reset your password
              </Text>
            </View>

            {/* Form */}
            <View className="space-y-6">
              <View>
                <Text className="text-foreground font-medium mb-2 ml-1">Email Address</Text>
                <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted shadow-sm">
                  <View className="p-3 pl-4">
                    <Ionicons name="mail-outline" size={22} color="hsl(200, 70%, 40%)" />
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

              <TouchableOpacity 
                onPress={handleResetPassword}
                disabled={isSubmitting}
              >
                <View className="py-4 rounded-xl shadow-md mt-4 bg-primary">
                  <View className="flex-row justify-center items-center">
                    {isSubmitting ? (
                      <Text className="text-primary-foreground text-center text-lg font-semibold">
                        Sending...
                      </Text>
                    ) : (
                      <>
                        <Text className="text-primary-foreground text-center text-lg font-semibold mr-2">
                          Send Reset Link
                        </Text>
                        <Ionicons name="arrow-forward" size={20} color="white" />
                      </>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
              
              <View className="items-center mt-4">
                <TouchableOpacity onPress={() => router.back()}>
                  <View className="flex-row items-center">
                    <Ionicons name="arrow-back-outline" size={18} color="hsl(200, 70%, 40%)" />
                    <Text className="text-primary font-medium ml-1">
                      Back to login
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            {/* Info Box */}
            <View className="mt-12 bg-muted/50 p-4 rounded-lg border border-muted">
              <View className="flex-row items-start">
                <Ionicons name="information-circle-outline" size={22} color="hsl(200, 70%, 40%)" />
                <Text className="text-sm text-muted-foreground ml-2 flex-1">
                  If you don't receive an email within a few minutes, check your spam folder or 
                  contact support for assistance.
                </Text>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}