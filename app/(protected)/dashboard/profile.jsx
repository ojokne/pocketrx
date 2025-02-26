import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
  Alert
} from "react-native";
import { useAuth } from "../../../context/auth";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Profile() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometricLogin, setBiometricLogin] = useState(false);

  const handleLogout = async () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: async () => {
            const success = await logout();
            if (success) {
              router.replace("/login");
            }
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1">
        {/* Profile Header */}
        <View className="items-center py-6 bg-white border-b border-muted">
          <View className="mb-3 bg-primary/10 p-4 rounded-full">
            <Ionicons name="person" size={60} color="hsl(200, 70%, 40%)" />
          </View>
          <Text className="text-xl font-bold text-foreground">{user?.fullName || "Pharmacist"}</Text>
          <Text className="text-muted-foreground">{user?.email || "user@example.com"}</Text>
          <TouchableOpacity className="mt-2 flex-row items-center">
            <Text className="text-primary font-semibold mr-1">Edit Profile</Text>
            <Ionicons name="create-outline" size={16} color="hsl(200, 70%, 40%)" />
          </TouchableOpacity>
        </View>

        {/* Professional Information */}
        <View className="bg-white mt-3 px-4 py-3 border-b border-t border-muted">
          <Text className="text-sm text-muted-foreground mb-3">PROFESSIONAL INFORMATION</Text>
          
          <View className="flex-row items-center justify-between py-3 border-b border-muted">
            <View className="flex-row items-center">
              <Ionicons name="medical" size={22} color="hsl(200, 70%, 40%)" className="mr-3" />
              <Text className="text-foreground ml-2">License Number</Text>
            </View>
            <Text className="text-muted-foreground">PH-12345</Text>
          </View>

          <View className="flex-row items-center justify-between py-3 border-b border-muted">
            <View className="flex-row items-center">
              <Ionicons name="business-outline" size={22} color="hsl(200, 70%, 40%)" className="mr-3" />
              <Text className="text-foreground ml-2">Workplace</Text>
            </View>
            <Text className="text-muted-foreground">Kampala Pharmacy</Text>
          </View>

          <View className="flex-row items-center justify-between py-3">
            <View className="flex-row items-center">
              <Ionicons name="medal-outline" size={22} color="hsl(200, 70%, 40%)" className="mr-3" />
              <Text className="text-foreground ml-2">Specialization</Text>
            </View>
            <Text className="text-muted-foreground">Clinical</Text>
          </View>
        </View>

        {/* App Settings */}
        <View className="bg-white mt-3 px-4 py-3 border-b border-t border-muted">
          <Text className="text-sm text-muted-foreground mb-3">APP SETTINGS</Text>
          
          <View className="flex-row items-center justify-between py-3 border-b border-muted">
            <View className="flex-row items-center">
              <Ionicons name="notifications-outline" size={22} color="hsl(200, 70%, 40%)" className="mr-3" />
              <Text className="text-foreground ml-2">Notifications</Text>
            </View>
            <Switch
              trackColor={{ false: "#E2E8F0", true: "hsl(200, 70%, 70%)" }}
              thumbColor={notifications ? "hsl(200, 70%, 40%)" : "#f4f3f4"}
              onValueChange={setNotifications}
              value={notifications}
            />
          </View>

          <View className="flex-row items-center justify-between py-3 border-b border-muted">
            <View className="flex-row items-center">
              <Ionicons name="moon-outline" size={22} color="hsl(200, 70%, 40%)" className="mr-3" />
              <Text className="text-foreground ml-2">Dark Mode</Text>
            </View>
            <Switch
              trackColor={{ false: "#E2E8F0", true: "hsl(200, 70%, 70%)" }}
              thumbColor={darkMode ? "hsl(200, 70%, 40%)" : "#f4f3f4"}
              onValueChange={setDarkMode}
              value={darkMode}
            />
          </View>

          <View className="flex-row items-center justify-between py-3">
            <View className="flex-row items-center">
              <Ionicons name="finger-print-outline" size={22} color="hsl(200, 70%, 40%)" className="mr-3" />
              <Text className="text-foreground ml-2">Biometric Login</Text>
            </View>
            <Switch
              trackColor={{ false: "#E2E8F0", true: "hsl(200, 70%, 70%)" }}
              thumbColor={biometricLogin ? "hsl(200, 70%, 40%)" : "#f4f3f4"}
              onValueChange={setBiometricLogin}
              value={biometricLogin}
            />
          </View>
        </View>

        {/* Account Actions */}
        <View className="bg-white mt-3 px-4 py-3 border-b border-t border-muted">
          <Text className="text-sm text-muted-foreground mb-3">ACCOUNT</Text>
          
          <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-muted">
            <View className="flex-row items-center">
              <Ionicons name="lock-closed-outline" size={22} color="hsl(200, 70%, 40%)" className="mr-3" />
              <Text className="text-foreground ml-2">Change Password</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-muted">
            <View className="flex-row items-center">
              <Ionicons name="help-circle-outline" size={22} color="hsl(200, 70%, 40%)" className="mr-3" />
              <Text className="text-foreground ml-2">Help & Support</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between py-3 border-b border-muted">
            <View className="flex-row items-center">
              <Ionicons name="document-text-outline" size={22} color="hsl(200, 70%, 40%)" className="mr-3" />
              <Text className="text-foreground ml-2">Privacy Policy</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between py-3">
            <View className="flex-row items-center">
              <Ionicons name="information-circle-outline" size={22} color="hsl(200, 70%, 40%)" className="mr-3" />
              <Text className="text-foreground ml-2">About PocketRx</Text>
            </View>
            <View className="flex-row items-center">
              <Text className="text-muted-foreground mr-2">v1.0.0</Text>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity 
          className="bg-white mt-3 px-4 py-4 border-b border-t border-muted mb-8"
          onPress={handleLogout}
        >
          <View className="flex-row items-center justify-center">
            <Ionicons name="log-out-outline" size={22} color="hsl(350, 90%, 50%)" />
            <Text className="text-destructive font-semibold ml-2">Sign Out</Text>
          </View>
        </TouchableOpacity>

        {/* App Version */}
        <View className="items-center my-6">
          <Text className="text-muted-foreground text-sm">PocketRx v1.0.0</Text>
          <Text className="text-muted-foreground text-xs mt-1">© 2025 PocketRx</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}