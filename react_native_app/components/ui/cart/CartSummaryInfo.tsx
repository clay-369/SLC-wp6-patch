import React from "react"
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"
import { useAuth } from "@/contexts/AuthContext"

export default function CartSummaryInfo() {
  const [isShippingInfoVisible, setIsShippingInfoVisible] =
    React.useState(false)
  const [isAdressInfoVisisble, setIsAdressInfoVisible] = React.useState(false)
  const { user, isAdmin } = useAuth()
  console.log("User in CartSummaryInfo:", user)

  const shippingInfoText = "Verzending informatie: 1-2 werkdagen"
  const adressInfoText =
    "Bezorgadres komt hier, word uiteindelijk via backend opgehaald van ingelogde user"

  return (
    <>
      <View style={styles.section}>
        <View style={styles.rowBetween}>
          <Text style={styles.label}>Verzending</Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setIsShippingInfoVisible(true)}
          >
            <MaterialIcons name="info" size={18} color="#F59E0B" />
          </TouchableOpacity>
        </View>
        <View style={styles.rowBetween}>
          <Text style={styles.label}>Bezorgadres</Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setIsAdressInfoVisible(true)}
          >
            <MaterialIcons name="info" size={18} color="#F59E0B" />
          </TouchableOpacity>
        </View>
      </View>
      <Modal
        visible={isShippingInfoVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsShippingInfoVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.infoContainer}>
            <View style={styles.infoHeaderRow}>
              <Text style={styles.infoTitle}>Verzending Informatie</Text>
              <TouchableOpacity
                onPress={() => setIsShippingInfoVisible(false)}
                style={styles.closeButton}
                activeOpacity={0.7}
              >
                <MaterialIcons name="close" size={22} color="#F59E0B" />
              </TouchableOpacity>
            </View>
            <Text style={styles.infoBodyText}>{shippingInfoText}</Text>
          </View>
        </View>
      </Modal>
      <Modal
        visible={isAdressInfoVisisble}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsAdressInfoVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.infoContainer}>
            <View style={styles.infoHeaderRow}>
              <Text style={styles.infoTitle}>Bezorgadres Informatie</Text>
              <TouchableOpacity
                onPress={() => setIsAdressInfoVisible(false)}
                style={styles.closeButton}
                activeOpacity={0.7}
              >
                <MaterialIcons name="close" size={22} color="#F59E0B" />
              </TouchableOpacity>
            </View>
            <Text style={styles.infoBodyText}>
              {user?.street} {user?.house_number} {user?.zipcode} {user?.city}
            </Text>
          </View>
        </View>
      </Modal>
    </>
  )
}

const styles = StyleSheet.create({
  section: {
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingTop: 12,
    marginTop: 8,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: "#374151",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.25)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  infoContainer: {
    width: "100%",
    maxWidth: 520,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 24,
    paddingVertical: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  infoHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: "#F59E0B",
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  closeButton: {
    paddingHorizontal: 4,
    paddingVertical: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  infoBodyText: {
    fontSize: 14,
    color: "#4B5563",
    lineHeight: 20,
    marginTop: 4,
  },
})
