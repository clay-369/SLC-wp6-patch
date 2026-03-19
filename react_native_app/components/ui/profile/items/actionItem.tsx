import React from "react"
import { StyleSheet, Text, View, TouchableOpacity, Alert, Platform } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "expo-router"

export default function ActionItem() {
  const { logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    if (Platform.OS === "web" && typeof window !== "undefined") {
      const confirmed = window.confirm("Weet je zeker dat je wilt uitloggen?")
        if (confirmed) {
            logout()
            router.replace("/login")
        }
    }
    Alert.alert(
      "Uitloggen",
      "Weet je zeker dat je wilt uitloggen?",
      [
        {
          text: "Annuleren",
          style: "cancel"
        },
        {
          text: "Uitloggen",
          onPress: () => {
            logout()
            router.replace("/login")
          },
          style: "destructive"
        }
      ]
    )
  }

  return (
    <View style={localStyles.container}>
      <TouchableOpacity activeOpacity={0.85}
        style={localStyles.logoutButton}
        onPress={handleLogout} accessibilityLabel="Uitloggen" accessibilityRole="button"
      >
        <View style={localStyles.inner}>
          <MaterialIcons name="logout" size={20} color="#FFF" />
          <Text style={localStyles.buttonText}>Uitloggen</Text>
        </View>
      </TouchableOpacity>
    </View>
  )
}

const localStyles = StyleSheet.create({
  container: {
    padding: 16,
  },
  logoutButton: {
    width: "100%",
    alignSelf: "stretch",
    backgroundColor: "#F59E0B",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  inner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#f0f7f7",
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  userInfo: {
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#f0f7f7",
  },
  row: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginBottom: 10,
  },
})
