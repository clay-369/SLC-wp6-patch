import { View, Text, TextInput, StyleSheet } from "react-native"

interface ProductStockRadiusProps {
  stock: number
  radius: number
  onStockChange: (text: string) => void
  onRadiusChange: (text: string) => void
}

export default function ProductStockRadius({
  stock,
  radius,
  onStockChange,
  onRadiusChange,
}: ProductStockRadiusProps) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoBox}>
        <Text style={styles.infoLabelText}>Voorraad</Text>
        <Text style={styles.infoHint} numberOfLines={2} ellipsizeMode="tail">
          Aantal dat gelijk leverbaar is
        </Text>
        <View style={styles.infoValue}>
          <TextInput
            keyboardType="numeric"
            placeholder="Bijv. 20"
            placeholderTextColor="#9CA3AF"
            value={stock}
            onChangeText={onStockChange}
            style={styles.infoValueInput}
          />
        </View>
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.infoLabelText}>Bezorgradius</Text>
        <Text style={styles.infoHint} numberOfLines={2} ellipsizeMode="tail">
          Maximale leveringsafstand in kilometers
        </Text>
        <View style={styles.infoValue}>
          <TextInput
            keyboardType="numeric"
            placeholder="Bijv. 15"
            placeholderTextColor="#9CA3AF"
            value={radius}
            onChangeText={onRadiusChange}
            style={styles.infoValueInput}
          />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  infoRow: {
    flexDirection: "row",
    gap: 16,
  },
  infoBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: "#F9FAFB",
    minHeight: 120,
  },
  infoLabelText: {
    color: "#373151",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 2,
  },
  infoHint: {
    fontSize: 12,
    color: "#9CA3AF",
    marginBottom: 8,
    minHeight: 32,
    lineHeight: 16,
  },
  infoValue: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 0,
    backgroundColor: "#FFFFFF",
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderLeftWidth: 3,
    borderLeftColor: "#F59E0B",
    paddingVertical: 4,
    height: 44,
  },
  infoValueInput: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
    paddingHorizontal: 10,
    paddingVertical: 0,
    height: "100%",
    outlineWidth: 0,
    outlineColor: "transparent",
  },
})
