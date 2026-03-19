import { View, Text, TextInput, StyleSheet } from "react-native"

interface ProductInformationProps {
  name: string
  description: string
  onNameChange: (text: string) => void
  onDescriptionChange: (text: string) => void
}

export default function ProductInformation({
  name,
  description,
  onNameChange,
  onDescriptionChange,
}: ProductInformationProps) {
  return (
    <>
      <View style={styles.fieldGroup}>
        <View style={styles.fieldLabelRow}>
          <Text style={styles.fieldLabel}>Pakket Naam</Text>
        </View>
        <View style={styles.nameRow}>
          <TextInput
            placeholder="Voorbeeld: Groentepakket"
            placeholderTextColor="#9CA3AF"
            value={name}
            onChangeText={onNameChange}
            style={styles.nameInput}
          />
        </View>
      </View>
      <View style={styles.fieldGroup}>
        <View style={styles.fieldLabelRow}>
          <Text style={styles.fieldLabel}>Korte beschrijving</Text>
          <Text style={styles.fieldHint}>
            Duidelijke beschrijving over het pakket
          </Text>
        </View>
        <TextInput
          multiline
          placeholder="Beschrijf het pakket kort maar krachtig"
          placeholderTextColor="#9CA3AF"
          value={description}
          onChangeText={onDescriptionChange}
          style={styles.descriptionInput}
        />
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  fieldGroup: {
    marginBottom: 18,
  },
  fieldLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 6,
  },
  fieldLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
  },
  fieldHint: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  nameInput: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderWidth: 1,
    borderLeftWidth: 3,
    borderLeftColor: "#F59E0B",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    color: "#111827",
    outlineWidth: 0,
    outlineColor: "transparent",
  },
  descriptionInput: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderWidth: 1,
    borderLeftWidth: 3,
    borderLeftColor: "#F59E0B",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    minHeight: 110,
    textAlignVertical: "top",
    color: "#111827",
    outlineWidth: 0,
    outlineColor: "transparent",
  },
})
