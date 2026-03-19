import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native"
import { MaterialIcons } from "@expo/vector-icons"

interface PackageItemsProps {
  items: string[]
  onItemChange: (index: number, text: string) => void
  onAddItem: () => void
  onRemoveItem: (index: number) => void
}

export default function PackageItems({
  items,
  onItemChange,
  onAddItem,
  onRemoveItem,
}: PackageItemsProps) {
  const canRemove = items.length > 1
  return (
    <View style={styles.fieldGroup}>
      <View style={styles.fieldLabelRow}>
        <Text style={styles.fieldLabel}>Pakket onderdelen</Text>
        <Text style={styles.fieldHint}>
          Onderdelen die in het pakket zitten
        </Text>
      </View>
      <View style={styles.packageContainer}>
        {items.map((item, index) => (
          <View key={index} style={styles.packageItemRow}>
            <TextInput
              placeholder={`Product ${index + 1}`}
              placeholderTextColor="#9CA3AF"
              value={item}
              onChangeText={(text) => onItemChange(index, text)}
              style={styles.packageItemInput}
            />
            <TouchableOpacity
              onPress={() => canRemove && onRemoveItem(index)}
              activeOpacity={0.8}
              style={[
                styles.removeItemButton,
                !canRemove && styles.removeItemButtonDisabled,
              ]}
            >
              <MaterialIcons
                name="close"
                size={18}
                style={styles.removeItemIcon}
              />
            </TouchableOpacity>
          </View>
        ))}
      </View>
      <View style={styles.addItemRow}>
        <TouchableOpacity
          onPress={onAddItem}
          activeOpacity={0.85}
          style={styles.addItemButton}
        >
          <View style={styles.addItemIcon}>
            <MaterialIcons
              name="add"
              size={18}
              style={styles.addItemIconInner}
            />
          </View>
          <Text style={styles.addItemLabel}>Product toevoegen</Text>
        </TouchableOpacity>
      </View>
    </View>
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
  packageContainer: {
    borderRadius: 8,
    borderWidth: 0,
    overflow: "visible",
  },
  packageItemRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  packageItemInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: "#1F2937",
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderWidth: 1,
    borderLeftWidth: 3,
    borderLeftColor: "#F59E0B",
    borderRadius: 8,
    outlineWidth: 0,
    outlineColor: "transparent",
  },
  removeItemButton: {
    marginLeft: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 0,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
  },
  removeItemButtonDisabled: {
    opacity: 0.3,
  },
  removeItemIcon: {
    color: "#DC2626",
  },
  addItemRow: {
    marginTop: 10,
    alignItems: "flex-start",
  },
  addItemButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 0,
  },
  addItemIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F59E0B",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  addItemIconInner: {
    color: "#FFFFFF",
  },
  addItemLabel: {
    fontSize: 14,
    color: "#F59E0B",
    fontWeight: "600",
  },
})
