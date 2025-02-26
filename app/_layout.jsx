import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { SplashScreen } from "expo-router";
import { useEffect } from "react";
import "../global.css";

export default function RootLayout() {
  // const [fontsLoaded] = useFonts({
  //   "Inter-Regular": require("../assets/fonts/Inter_24pt-Light.ttf"),
  //   "Inter-Regular": require("../assets/fonts/Inter_24pt-Regular.ttf"),
  //   "Inter-Medium": require("../assets/fonts/Inter_24pt-Medium.ttf"),
  //   "Inter-SemiBold": require("../assets/fonts/Inter_24pt-SemiBold.ttf"),
  //   "Inter-Bold": require("../assets/fonts/Inter_24pt-Bold.ttf"),
  // });
  const [fontsLoaded] = useFonts({
    "Montserrat-Regular": require("../assets/fonts/Montserrat-Light.ttf"),
    "Montserrat-Regular": require("../assets/fonts/Montserrat-Regular.ttf"),
    "Montserrat-Medium": require("../assets/fonts/Montserrat-Medium.ttf"),
    "Montserrat-SemiBold": require("../assets/fonts/Montserrat-SemiBold.ttf"),
    "Montserrat-Bold": require("../assets/fonts/Montserrat-Bold.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="/" />
      <Stack.Screen name="/login" /> <Stack.Screen name="/signup" />
      <Stack.Screen name="/forgot-password" />
    </Stack>
  );
}
