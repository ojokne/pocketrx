import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../../context/auth";
import { TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function DashboardLayout() {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    const success = await logout();
    if (success) {
      router.replace("/login");
    }
  };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "hsl(200, 70%, 40%)",
        tabBarInactiveTintColor: "gray",
        headerStyle: {
          backgroundColor: "white",
        },
        headerShadowVisible: false,
        headerRight: () => (
          <TouchableOpacity onPress={handleLogout} className="mr-4">
            <Ionicons
              name="log-out-outline"
              size={24}
              color="hsl(200, 70%, 40%)"
            />
          </TouchableOpacity>
        ),
        headerShown:false,
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Welcome",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="prescriptions"
        options={{
          title: "Prescriptions",
          tabBarIcon: ({ color }) => (
            <Ionicons name="medkit-outline" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="references"
        options={{
          title: "References",
          tabBarIcon: ({ color }) => (
            <Ionicons name="book-outline" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-outline" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
