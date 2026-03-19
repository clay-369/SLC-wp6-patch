import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native"
import { Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"
import "react-native-reanimated"

import { useColorScheme } from "@/hooks/use-color-scheme"
import { AuthProvider } from "@/contexts/AuthContext"

export const unstable_settings = {
  anchor: "(tabs)",
}

export default function RootLayout() {
  const colorScheme = useColorScheme()
  const lightTheme = {
    ...DefaultTheme,
    colors: { ...DefaultTheme.colors, background: "#FFFFFF" },
  }
  const darkTheme = {
    ...DarkTheme,
    colors: { ...DarkTheme.colors, background: "#000" },
  }

  return (
    <AuthProvider>
      <ThemeProvider value={colorScheme === "dark" ? darkTheme : lightTheme}>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="(login)" options={{ headerShown: false }} />
          <Stack.Screen name="cart/cart" options={{ headerShown: false }} />
          <Stack.Screen
            name="productAdd/productAdd"
            options={{ headerShown: false }}
          />
          <Stack.Screen name="(detail)" options={{ headerShown: false }} />
          <Stack.Screen
            name="productDetail/[id]"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="changeProduct/[id]"
            options={{ headerShown: false }}
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </AuthProvider>
  )
}
