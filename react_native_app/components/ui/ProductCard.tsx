import { useRouter } from "expo-router"
import { Image, Pressable, StyleSheet, Text, View, TouchableOpacity } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"
import { useAuth } from "@/contexts/AuthContext"
type ProductCardProps = {
  id: string
  name: string
  mainImage: string
  images: string[]
}

export function ProductCard({ id, name, mainImage, images }: ProductCardProps) {
  const router = useRouter()
  const { isAdmin } = useAuth()
  const handlePress = () => {
    if (isAdmin) return
    router.push(`/productDetail/${id}`)
  }

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{name}</Text>
        {isAdmin && (
            <TouchableOpacity style={styles.iconButton} onPress={() => router.push(`/changeProduct/${id}`)} accessibilityLabel="Bewerk product">
                <MaterialIcons name="edit-square" size={24} color="#FFF" />
            </TouchableOpacity>
        )}
      </View>
      <View style={styles.mainImageShadow}>
        <Image source={{ uri: mainImage }} style={styles.mainImage} />
      </View>
      <View style={styles.imageRow}>
        {images.map((img, idx) => (
          <View key={idx} style={styles.thumbShadow}>
            <Image
              source={{
                uri:
                  "http://localhost:8000" + img ||
                  "https://via.placeholder.com/70x70.png?text=Img",
              }}
              style={styles.thumb}
            />
          </View>
        ))}
      </View>
      {!isAdmin && (
          <Pressable onPress={handlePress} style={({ pressed }) => [styles.overlay, pressed && styles.cardPressed]}></Pressable>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    width: 300,
    margin: 15,
    borderRadius: 12,
    alignItems: "center",
    paddingBottom: 12,
    backgroundColor: "transparent",
    cursor: "pointer",
  },
  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  header: {
    width: "100%",
    backgroundColor: "#F59E0B",
    paddingVertical: 10,
    alignItems: "center",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    position: "relative",
  },
  iconButton: {
    position: "absolute",
    right: 12,
    top: 8,
    zIndex: 2,
  },
  iconCircle: {
    backgroundColor: '#F59E0B',
    borderRadius: 16,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  title: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  mainImage: {
    width: "100%",
    height: 150,
    resizeMode: "cover",
  },
  mainImageShadow: {
    width: "100%",
    borderBottomRightRadius: 12,
    borderBottomLeftRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
  },

  imageRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 4,
  },
  thumbShadow: {
    width: 70,
    height: 70,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  thumb: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
})
