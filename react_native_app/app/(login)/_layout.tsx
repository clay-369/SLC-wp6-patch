import { Tabs } from "expo-router"
import React from "react"
import { Platform, useWindowDimensions } from "react-native"

import { HapticTab } from "@/components/haptic-tab"
import TabBarBackground from "@/components/ui/TabBarBackground"
import { Colors } from "@/constants/Colors"
import { useColorScheme } from "@/hooks/useColorScheme"
import { MaterialCommunityIcons } from "@expo/vector-icons"

export default function TabLayout() {
  const colorScheme = useColorScheme()
  const { width } = useWindowDimensions()
  const showLabel = width > 600
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            position: "absolute",
          },
          default: {},
        }),
        tabBarShowLabel: showLabel,
      }}
    >
      <Tabs.Screen
        name="login"
        options={{
          title: "Inloggen",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="login-variant"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="register"
        options={{
          title: "Registreren",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="clipboard-edit-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  )
}
