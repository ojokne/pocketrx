import { Stack } from "expo-router";

// This layout is specifically for protected routes
export default function ProtectedLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="change-password"/>
      {/* <Stack.Screen name="account" /> */}
    </Stack>
  );
}
