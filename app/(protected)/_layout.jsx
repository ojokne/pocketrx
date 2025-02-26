import { Stack, Redirect } from "expo-router";
import { useAuth } from "../../context/auth";

// This layout is specifically for protected routes
export default function ProtectedLayout() {
  const { user, loading } = useAuth();

  // If the user is not logged in, redirect to the login page
  if (!loading && !user) {
    return <Redirect href="/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="dashboard" />
      <Stack.Screen name="account" />
    </Stack>
  );
}
