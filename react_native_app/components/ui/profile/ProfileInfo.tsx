import { Image } from "expo-image"
import { StyleSheet, Text, View } from "react-native"

interface ProfileProps {
  mainImage: string
  firstName?: string
  lastName?: string
  username?: string
  email?: string
}

export default function ProfileInfo({ mainImage, firstName, lastName, username, email }: ProfileProps) {
  return (
    <View style={styles.leftCol}>
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: mainImage }}
          style={styles.productImage}
          contentFit="cover"
          transition={300}
        />{" "}
        <Text style={styles.productTitle}>
          {[firstName, lastName].filter(Boolean).join(" ") || "Naam"}
        </Text>
        <Text style={styles.profileDescription}>{username || "Gebruikersnaam"}</Text>
        <Text style={styles.profileDescription}>{email || "E-mail"}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  leftCol: {
    flex: 1,
    minWidth: 420,
  },
  imageWrapper: {
    width: "100%",
    maxWidth: 480,
    aspectRatio: 1,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  productImage: {
    width: "50%",
    height: "50%",
    borderRadius: 200,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
  },
  productTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 12,
  },
  profileDescription: {
    fontSize: 32,
    color: "#1F2937",
    marginBottom: 12,
  },
})
