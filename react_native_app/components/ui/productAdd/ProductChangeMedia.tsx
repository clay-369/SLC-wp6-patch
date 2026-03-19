import { Image, View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"
import ProductAddButton from "./ProductAddButton"
import useProductImages from "@/hooks/useProductImages"
import { useEffect, useState } from "react"

type ProductAddMediaProps = {
  images: File[]
  onChange: (patch: { images: File[] }) => void
}

export default function ProductChangeMedia({
  images,
  onChange,
}: ProductAddMediaProps) {
  const {
    mainImageUri,
    extraImageUris,
    mainImageFile,
    extraImageFiles,
    pickMainImage,
    pickExtraImage,
    clearMainImage,
    clearExtraImage,
  } = useProductImages()

  useEffect(() => {
    const files: File[] = []

    if (mainImageFile) files.push(mainImageFile)
    else files.push(null as any)

    extraImageFiles.forEach((file) => {
      if (file) files.push(file)
      else files.push(null as any)
    })
    console.log("Updating images in ProductAddMedia:", files)
    onChange({ images: files })
  }, [mainImageFile, ...extraImageFiles])

  return (
    <View style={styles.container}>
      <View style={styles.mainCard}>
        {mainImageUri ? (
          <>
            <Image source={{ uri: mainImageUri }} style={styles.mainImage} />
            <TouchableOpacity
              style={styles.mainImageRemove}
              onPress={clearMainImage}
              activeOpacity={0.85}
            >
              <MaterialIcons name="close" size={18} color="#F59E0B" />
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.mainContent}>
            <View style={styles.mainIconCircle}>
              <MaterialIcons name="image" size={32} color="#9CA3AF" />
            </View>
            <Text style={styles.mainTitle}>Main Afbeelding</Text>
            <Text style={styles.mainSubTitle}>
              Voeg een duidelijke foto van je pakket toe
            </Text>
            <TouchableOpacity
              style={styles.mainButton}
              activeOpacity={0.85}
              onPress={pickMainImage}
            >
              <MaterialIcons name="upload" size={18} color="#FFFFFF" />
              <Text style={styles.mainButtonText}>Afbeelding Uploaden</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      <View style={styles.thumbRow}>
        {[0, 1, 2].map((index) => (
          <View key={index} style={styles.thumbCard}>
            <TouchableOpacity
              style={styles.thumbInner}
              activeOpacity={0.85}
              onPress={() => pickExtraImage(index)}
            >
              {extraImageUris[index] ? (
                <>
                  <Image
                    source={{ uri: extraImageUris[index] as string }}
                    style={styles.thumbImage}
                  />
                  <TouchableOpacity
                    style={styles.thumbRemove}
                    onPress={() => clearExtraImage(index)}
                  >
                    <MaterialIcons name="close" size={16} color="#F59E0B" />
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <View style={styles.thumbPlusCircle}>
                    <MaterialIcons name="add" size={20} color="#F59E0B" />
                  </View>
                  <Text style={styles.thumbText}>Foto {index + 1}</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 320,
    paddingVertical: 8,
  },
  mainCard: {
    width: "100%",
    aspectRatio: 16 / 9,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: "hidden",
  },
  mainContent: {
    width: "100%",
    height: "100%",
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  mainImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  mainImageRemove: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F59E0B",
    alignItems: "center",
    justifyContent: "center",
  },
  mainIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  mainTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  mainSubTitle: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 16,
  },
  mainButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: "#F59E0B",
    gap: 6,
  },
  mainButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  thumbRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
    marginBottom: 24,
    gap: 12,
  },
  thumbCard: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  thumbInner: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
  },
  thumbImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    borderRadius: 10,
  },
  thumbPlusCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#F59E0B",
    alignItems: "center",
    justifyContent: "center",
  },
  thumbRemove: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F59E0B",
    alignItems: "center",
    justifyContent: "center",
  },
  thumbText: {
    marginTop: 4,
    fontSize: 12,
    color: "#9CA3AF",
  },
})
