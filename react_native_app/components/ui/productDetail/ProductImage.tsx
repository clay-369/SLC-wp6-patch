import { View, StyleSheet } from "react-native"
import { Image } from "expo-image"

interface ProductImageProps {
  mainImage: string
}

export default function ProductImage({ mainImage }: ProductImageProps) {
  return (
    <View style={styles.leftCol}>
      <View style={styles.imageWrapper}>
        <Image
          source={{
            uri: mainImage || "https://via.placeholder.com/70x70.png?text=Img",
          }}
          style={styles.productImage}
          contentFit="cover"
          transition={300}
        />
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
    elevation: 4,
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
  },
  productImage: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
  },
})
