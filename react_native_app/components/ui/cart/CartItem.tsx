import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { Image } from "expo-image"
import { MaterialIcons } from "@expo/vector-icons"

export type CartItemProps = {
  name: string
  mainImage: string
  voorraad: number
  onRemove?: () => void
  variant?: "single" | "list"
}

export default function CartItem({
  name,
  mainImage,
  voorraad,
  onRemove,
  variant = "list",
}: CartItemProps) {
  const inStock = voorraad > 0
  const isSingle = variant === "single"

  return (
    <View style={[styles.card, isSingle && styles.cardSingle]}>
      <View
        style={[styles.imageWrapper, isSingle && styles.imageWrapperSingle]}
      >
        <Image
          source={{ uri: "http://localhost:8000" + mainImage }}
          style={[styles.image, isSingle && styles.imageSingle]}
          contentFit="cover"
          transition={300}
        />
      </View>

      <View style={[styles.content, isSingle && styles.contentSingle]}>
        <Text style={[styles.title, isSingle && styles.titleSingle]}>
          {name}
        </Text>

        <View style={styles.metaSection}>
          <View style={styles.stockRow}>
            <Text
              style={[
                styles.stockText,
                { color: inStock ? "#10B981" : "#EF4444" },
              ]}
            >
              {inStock ? "Op voorraad" : "Niet op voorraad"}
            </Text>
            <MaterialIcons
              name={inStock ? "check-circle" : "cancel"}
              size={18}
              color={inStock ? "#10B981" : "#ef4444"}
              style={styles.stockIcon}
            />
          </View>
          <TouchableOpacity
            style={styles.removeRow}
            activeOpacity={0.8}
            onPress={onRemove}
          >
            <Text style={styles.removeText}>Verwijderen</Text>
            <MaterialIcons name="delete-outline" size={18} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    flexDirection: "row",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
    marginBottom: 20,
    minHeight: 170,
  },
  cardSingle: {
    flexDirection: "column",
    minHeight: undefined,
  },
  imageWrapper: {
    width: 190,
    backgroundColor: "#F9FAFB",
  },
  imageWrapperSingle: {
    width: "100%",
  },
  image: {
    width: "100%",
    height: "100%",
    aspectRatio: 4 / 3,
  },
  imageSingle: {
    height: undefined,
    aspectRatio: 4 / 3,
  },
  content: {
    flex: 1,
    paddingHorizontal: 22,
    paddingVertical: 20,
    justifyContent: "space-between",
  },
  contentSingle: {
    paddingHorizontal: 22,
    paddingVertical: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 16,
  },
  titleSingle: {
    fontSize: 22,
    marginTop: 12,
  },
  metaSection: {
    gap: 4,
  },
  stockRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    marginBottom: 2,
  },
  stockText: {
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 18,
    marginRight: 4,
  },
  stockIcon: {},
  removeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  removeText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#EF4444",
    lineHeight: 18,
    marginRight: 4,
  },
})
