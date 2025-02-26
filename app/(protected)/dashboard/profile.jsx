import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
  Alert,
} from "react-native";
import { useAuth } from "../../../context/auth";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function Profile() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometricLogin, setBiometricLogin] = useState(false);

  const handleLogout = async () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          const success = await logout();
          if (success) {
            router.replace("/login");
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Profile Header with Gradient */}
        <LinearGradient
          colors={["hsl(200, 70%, 40%)", "hsl(200, 70%, 30%)"]}
          className="px-5 pt-14 pb-8 rounded-b-3xl shadow-md"
        >
          <View className="items-center">
            <View className="mb-4 bg-white/20 p-5 rounded-full border-4 border-white/30 shadow-lg">
              <Ionicons name="person" size={65} color="white" />
            </View>
            <Text className="text-2xl font-bold text-white">
              {user?.fullName || "Pharmacist"}
            </Text>
            <Text className="text-white/80 mt-1 text-base">
              {user?.email || "user@example.com"}
            </Text>
            <TouchableOpacity className="mt-4 flex-row items-center bg-white/20 px-4 py-2 rounded-full">
              <Ionicons name="create-outline" size={18} color="white" />
              <Text className="text-white font-semibold ml-2">
                Edit Profile
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View className="px-5 py-4">
          {/* Professional Information */}
          <View className="bg-white rounded-2xl shadow-sm border border-muted mb-6">
            <View className="p-4 border-b border-muted">
              <View className="flex-row items-center">
                <View className="bg-primary/10 p-2 rounded-md mr-3">
                  <Ionicons
                    name="briefcase"
                    size={20}
                    color="hsl(200, 70%, 40%)"
                  />
                </View>
                <Text className="font-bold text-base text-foreground">
                  Professional Info
                </Text>
              </View>
            </View>

            <View className="p-4">
              <View className="flex-row items-center justify-between py-3 border-b border-muted">
                <View className="flex-row items-center">
                  <Ionicons
                    name="medical"
                    size={22}
                    color="hsl(200, 70%, 40%)"
                  />
                  <Text className="text-foreground font-medium ml-3">
                    License Number
                  </Text>
                </View>
                <Text className="text-muted-foreground font-medium">
                  PH-12345
                </Text>
              </View>

              <View className="flex-row items-center justify-between py-3 border-b border-muted">
                <View className="flex-row items-center">
                  <Ionicons
                    name="business-outline"
                    size={22}
                    color="hsl(200, 70%, 40%)"
                  />
                  <Text className="text-foreground font-medium ml-3">
                    Workplace
                  </Text>
                </View>
                <Text className="text-muted-foreground font-medium">
                  Kampala Pharmacy
                </Text>
              </View>

              <View className="flex-row items-center justify-between py-3">
                <View className="flex-row items-center">
                  <Ionicons
                    name="medal-outline"
                    size={22}
                    color="hsl(200, 70%, 40%)"
                  />
                  <Text className="text-foreground font-medium ml-3">
                    Specialization
                  </Text>
                </View>
                <View className="bg-primary/10 py-1 px-3 rounded-full">
                  <Text className="text-primary font-medium">Clinical</Text>
                </View>
              </View>
            </View>
          </View>

          {/* App Settings */}
          <View className="bg-white rounded-2xl shadow-sm border border-muted mb-6">
            <View className="p-4 border-b border-muted">
              <View className="flex-row items-center">
                <View className="bg-secondary/10 p-2 rounded-md mr-3">
                  <Ionicons
                    name="settings-sharp"
                    size={20}
                    color="hsl(150, 50%, 40%)"
                  />
                </View>
                <Text className="font-bold text-base text-foreground">
                  App Settings
                </Text>
              </View>
            </View>

            <View className="p-4">
              <View className="flex-row items-center justify-between py-3 border-b border-muted">
                <View className="flex-row items-center">
                  <Ionicons
                    name="notifications-outline"
                    size={22}
                    color="hsl(200, 70%, 40%)"
                  />
                  <Text className="text-foreground font-medium ml-3">
                    Notifications
                  </Text>
                </View>
                <Switch
                  trackColor={{ false: "#E2E8F0", true: "hsl(200, 70%, 70%)" }}
                  thumbColor={notifications ? "hsl(200, 70%, 40%)" : "#f4f3f4"}
                  onValueChange={setNotifications}
                  value={notifications}
                  ios_backgroundColor="#E2E8F0"
                />
              </View>

              <View className="flex-row items-center justify-between py-3 border-b border-muted">
                <View className="flex-row items-center">
                  <Ionicons
                    name="moon-outline"
                    size={22}
                    color="hsl(200, 70%, 40%)"
                  />
                  <Text className="text-foreground font-medium ml-3">
                    Dark Mode
                  </Text>
                </View>
                <Switch
                  trackColor={{ false: "#E2E8F0", true: "hsl(200, 70%, 70%)" }}
                  thumbColor={darkMode ? "hsl(200, 70%, 40%)" : "#f4f3f4"}
                  onValueChange={setDarkMode}
                  value={darkMode}
                  ios_backgroundColor="#E2E8F0"
                />
              </View>

              <View className="flex-row items-center justify-between py-3">
                <View className="flex-row items-center">
                  <Ionicons
                    name="finger-print-outline"
                    size={22}
                    color="hsl(200, 70%, 40%)"
                  />
                  <Text className="text-foreground font-medium ml-3">
                    Biometric Login
                  </Text>
                </View>
                <Switch
                  trackColor={{ false: "#E2E8F0", true: "hsl(200, 70%, 70%)" }}
                  thumbColor={biometricLogin ? "hsl(200, 70%, 40%)" : "#f4f3f4"}
                  onValueChange={setBiometricLogin}
                  value={biometricLogin}
                  ios_backgroundColor="#E2E8F0"
                />
              </View>
            </View>
          </View>

          {/* Account Actions */}
          <View className="bg-white rounded-2xl shadow-sm border border-muted mb-6">
            <View className="p-4 border-b border-muted">
              <View className="flex-row items-center">
                <View className="bg-accent/10 p-2 rounded-md mr-3">
                  <Ionicons
                    name="shield-checkmark"
                    size={20}
                    color="hsl(180, 70%, 45%)"
                  />
                </View>
                <Text className="font-bold text-base text-foreground">
                  Account
                </Text>
              </View>
            </View>

            <View className="p-4">
              <TouchableOpacity
                className="flex-row items-center justify-between py-3.5 border-b border-muted"
                onPress={() => router.push("/account/change-password")}
              >
                <View className="flex-row items-center">
                  <View className="bg-primary/5 p-2 rounded-full mr-2">
                    <Ionicons
                      name="lock-closed-outline"
                      size={20}
                      color="hsl(200, 70%, 40%)"
                    />
                  </View>
                  <Text className="text-foreground font-medium ml-2">
                    Change Password
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#64748B" />
              </TouchableOpacity>

              <TouchableOpacity
                className="flex-row items-center justify-between py-3.5 border-b border-muted"
                onPress={() => router.push("/account/help-support")}
              >
                <View className="flex-row items-center">
                  <View className="bg-primary/5 p-2 rounded-full mr-2">
                    <Ionicons
                      name="help-circle-outline"
                      size={20}
                      color="hsl(200, 70%, 40%)"
                    />
                  </View>
                  <Text className="text-foreground font-medium ml-2">
                    Help & Support
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#64748B" />
              </TouchableOpacity>

              <TouchableOpacity
                className="flex-row items-center justify-between py-3.5 border-b border-muted"
                onPress={() => router.push("/account/privacy-policy")}
              >
                <View className="flex-row items-center">
                  <View className="bg-primary/5 p-2 rounded-full mr-2">
                    <Ionicons
                      name="document-text-outline"
                      size={20}
                      color="hsl(200, 70%, 40%)"
                    />
                  </View>
                  <Text className="text-foreground font-medium ml-2">
                    Privacy Policy
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#64748B" />
              </TouchableOpacity>

              <TouchableOpacity
                className="flex-row items-center justify-between py-3.5"
                onPress={() => router.push("/account/about")}
              >
                <View className="flex-row items-center">
                  <View className="bg-primary/5 p-2 rounded-full mr-2">
                    <Ionicons
                      name="information-circle-outline"
                      size={20}
                      color="hsl(200, 70%, 40%)"
                    />
                  </View>
                  <Text className="text-foreground font-medium ml-2">
                    About PocketRx
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <View className="bg-muted/50 py-1 px-2 rounded-md mr-2">
                    <Text className="text-muted-foreground text-xs">
                      v1.0.0
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#64748B" />
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Sign Out Button */}
          <TouchableOpacity
            className="bg-white rounded-2xl shadow-sm border border-red-200 mb-8"
            onPress={handleLogout}
          >
            <LinearGradient
              colors={["hsl(350, 90%, 95%)", "hsl(350, 90%, 90%)"]}
              className="rounded-2xl py-4 px-4"
            >
              <View className="flex-row items-center justify-center">
                <Ionicons
                  name="log-out-outline"
                  size={22}
                  color="hsl(350, 90%, 45%)"
                />
                <Text className="text-red-500 font-bold ml-2 text-base">
                  Sign Out
                </Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* App Version */}
          <View className="items-center my-6">
            <Image
              source={require("../../../assets/images/logo.png")}
              className="h-10 w-10 mb-2 opacity-60"
              resizeMode="contain"
            />
            <Text className="text-muted-foreground text-sm">
              PocketRx v1.0.0
            </Text>
            <Text className="text-muted-foreground text-xs mt-1">
              © 2025 PocketRx
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
