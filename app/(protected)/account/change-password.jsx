import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useAuth } from "../../../context/auth";
import { StatusBar } from "expo-status-bar";

export default function ChangePassword() {
  const { user } = useAuth();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordInfo, setPasswordInfo] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const validateForm = () => {
    let isValid = true;
    const newErrors = {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    };

    // Validate current password
    if (!passwordInfo.currentPassword) {
      newErrors.currentPassword = "Current password is required";
      isValid = false;
    }

    // Validate new password
    if (!passwordInfo.newPassword) {
      newErrors.newPassword = "New password is required";
      isValid = false;
    } else if (passwordInfo.newPassword.length < 8) {
      newErrors.newPassword = "Password must be at least 8 characters";
      isValid = false;
    }

    // Validate confirm password
    if (!passwordInfo.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your new password";
      isValid = false;
    } else if (passwordInfo.newPassword !== passwordInfo.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulating API call - replace with actual API call
    setTimeout(() => {
      setIsSubmitting(false);

      // Success scenario
      Alert.alert(
        "Password Updated",
        "Your password has been successfully changed.",
        [{ text: "OK", onPress: () => router.back() }]
      );
    }, 1500);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <StatusBar style="light"/>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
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
                  Secure Your Account
                </Text>
                <Text className="text-white/80 mt-1">
                  Update your password regularly to protect your account
                </Text>
              </View>
            </View>
          </LinearGradient>

          <View className="px-5 py-6">
            <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-6">
              {/* Current Password Input */}
              <View className="mb-5">
                <Text className="text-foreground font-medium mb-2 ml-1">
                  Current Password
                </Text>
                <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted shadow-sm">
                  <View className="p-3 pl-4 bg-primary/5">
                    <Ionicons
                      name="key-outline"
                      size={22}
                      color="hsl(200, 70%, 40%)"
                    />
                  </View>
                  <TextInput
                    className="flex-1 p-3.5 pl-3 text-foreground"
                    placeholder="Enter current password"
                    secureTextEntry={!showCurrentPassword}
                    value={passwordInfo.currentPassword}
                    onChangeText={(text) =>
                      setPasswordInfo({
                        ...passwordInfo,
                        currentPassword: text,
                      })
                    }
                  />
                  <TouchableOpacity
                    onPress={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="pr-4"
                  >
                    <Ionicons
                      name={
                        showCurrentPassword ? "eye-off-outline" : "eye-outline"
                      }
                      size={22}
                      color="#64748B"
                    />
                  </TouchableOpacity>
                </View>
                {errors.currentPassword ? (
                  <Text className="text-red-500 text-sm mt-1 ml-1">
                    {errors.currentPassword}
                  </Text>
                ) : null}
              </View>

              {/* New Password Input */}
              <View className="mb-5">
                <Text className="text-foreground font-medium mb-2 ml-1">
                  New Password
                </Text>
                <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted shadow-sm">
                  <View className="p-3 pl-4 bg-primary/5">
                    <Ionicons
                      name="lock-closed-outline"
                      size={22}
                      color="hsl(200, 70%, 40%)"
                    />
                  </View>
                  <TextInput
                    className="flex-1 p-3.5 pl-3 text-foreground"
                    placeholder="Enter new password"
                    secureTextEntry={!showNewPassword}
                    value={passwordInfo.newPassword}
                    onChangeText={(text) =>
                      setPasswordInfo({ ...passwordInfo, newPassword: text })
                    }
                  />
                  <TouchableOpacity
                    onPress={() => setShowNewPassword(!showNewPassword)}
                    className="pr-4"
                  >
                    <Ionicons
                      name={showNewPassword ? "eye-off-outline" : "eye-outline"}
                      size={22}
                      color="#64748B"
                    />
                  </TouchableOpacity>
                </View>
                {errors.newPassword ? (
                  <Text className="text-red-500 text-sm mt-1 ml-1">
                    {errors.newPassword}
                  </Text>
                ) : null}
              </View>

              {/* Confirm Password Input */}
              <View className="mb-5">
                <Text className="text-foreground font-medium mb-2 ml-1">
                  Confirm New Password
                </Text>
                <View className="flex-row items-center bg-muted rounded-xl overflow-hidden border border-muted shadow-sm">
                  <View className="p-3 pl-4 bg-primary/5">
                    <Ionicons
                      name="shield-checkmark-outline"
                      size={22}
                      color="hsl(200, 70%, 40%)"
                    />
                  </View>
                  <TextInput
                    className="flex-1 p-3.5 pl-3 text-foreground"
                    placeholder="Confirm new password"
                    secureTextEntry={!showConfirmPassword}
                    value={passwordInfo.confirmPassword}
                    onChangeText={(text) =>
                      setPasswordInfo({
                        ...passwordInfo,
                        confirmPassword: text,
                      })
                    }
                  />
                  <TouchableOpacity
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="pr-4"
                  >
                    <Ionicons
                      name={
                        showConfirmPassword ? "eye-off-outline" : "eye-outline"
                      }
                      size={22}
                      color="#64748B"
                    />
                  </TouchableOpacity>
                </View>
                {errors.confirmPassword ? (
                  <Text className="text-red-500 text-sm mt-1 ml-1">
                    {errors.confirmPassword}
                  </Text>
                ) : null}
              </View>

              {/* Password Requirements */}
              <View className="bg-muted/30 p-4 rounded-xl mb-5">
                <View className="flex-row items-center mb-2">
                  <Ionicons
                    name="information-circle"
                    size={18}
                    color="hsl(200, 70%, 40%)"
                  />
                  <Text className="ml-2 text-foreground font-medium">
                    Password Requirements
                  </Text>
                </View>
                <View className="space-y-2 ml-6">
                  <View className="flex-row items-center">
                    <Ionicons
                      name={
                        passwordInfo.newPassword.length >= 8
                          ? "checkmark-circle"
                          : "ellipse-outline"
                      }
                      size={16}
                      color={
                        passwordInfo.newPassword.length >= 8
                          ? "hsl(150, 50%, 40%)"
                          : "#64748B"
                      }
                    />
                    <Text className="ml-2 text-muted-foreground">
                      At least 8 characters
                    </Text>
                  </View>
                  <View className="flex-row items-center">
                    <Ionicons
                      name={
                        /[A-Z]/.test(passwordInfo.newPassword)
                          ? "checkmark-circle"
                          : "ellipse-outline"
                      }
                      size={16}
                      color={
                        /[A-Z]/.test(passwordInfo.newPassword)
                          ? "hsl(150, 50%, 40%)"
                          : "#64748B"
                      }
                    />
                    <Text className="ml-2 text-muted-foreground">
                      At least one uppercase letter
                    </Text>
                  </View>
                  <View className="flex-row items-center">
                    <Ionicons
                      name={
                        /[0-9]/.test(passwordInfo.newPassword)
                          ? "checkmark-circle"
                          : "ellipse-outline"
                      }
                      size={16}
                      color={
                        /[0-9]/.test(passwordInfo.newPassword)
                          ? "hsl(150, 50%, 40%)"
                          : "#64748B"
                      }
                    />
                    <Text className="ml-2 text-muted-foreground">
                      At least one number
                    </Text>
                  </View>
                </View>
              </View>

              {/* Update Button */}
              <TouchableOpacity
                className={`py-4 rounded-xl shadow-sm ${
                  isSubmitting ? "bg-primary/70" : "bg-primary"
                }`}
                onPress={handleSubmit}
                disabled={isSubmitting}
              >
                <View className="flex-row justify-center items-center">
                  {isSubmitting ? (
                    <Text className="text-white text-center font-semibold">
                      Updating...
                    </Text>
                  ) : (
                    <>
                      <Text className="text-white text-center font-semibold mr-2">
                        Update Password
                      </Text>
                      <Ionicons
                        name="shield-checkmark"
                        size={20}
                        color="white"
                      />
                    </>
                  )}
                </View>
              </TouchableOpacity>
            </View>

            {/* Security Note */}
            <View className="bg-white rounded-2xl shadow-sm p-5 border border-muted mb-8">
              <View className="flex-row items-start">
                <View className="bg-secondary/10 p-2 rounded-full mt-0.5">
                  <Ionicons
                    name="alert-circle"
                    size={18}
                    color="hsl(150, 50%, 40%)"
                  />
                </View>
                <View className="ml-3 flex-1">
                  <Text className="text-foreground font-medium mb-1">
                    Security Tips
                  </Text>
                  <Text className="text-muted-foreground text-sm">
                    • Do not reuse passwords across different services{"\n"}•
                    Never share your password with anyone{"\n"}• Consider using
                    a password manager{"\n"}• Enable biometric authentication
                    for added security
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
