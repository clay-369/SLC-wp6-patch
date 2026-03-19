import { useState, useEffect } from "react"
import * as ImagePicker from "expo-image-picker"

export type ProductImagesState = {
  mainImageUri: string | null
  extraImageUris: (string | null)[]
}

export default function useProductImages(
  initial?: Partial<ProductImagesState>
) {
  const [mainImageUri, setMainImageUri] = useState<string | null>(
    initial?.mainImageUri ?? null
  )
  const [extraImageUris, setExtraImageUris] = useState<(string | null)[]>(
    initial?.extraImageUris ?? [null, null, null]
  )
  useEffect(() => {
    if (!initial) return
    if (
      typeof initial.mainImageUri === "string" &&
      initial.mainImageUri.startsWith("http://localhost:8000")
    ) {
      setMainImageUri(initial.mainImageUri)
    }
    if (initial.extraImageUris) {
      initial.extraImageUris.forEach((uri, index) => {
        if (
          typeof uri === "string" &&
          uri.startsWith("http://localhost:8000")
        ) {
          setExtraImageUris((prev) => {
            const next = [...prev]
            next[index] = uri
            return next
          })
        }
      })
    }
  }, [initial])
  const [mainImageFile, setMainImageFile] = useState<File | null>(null)
  const [extraImageFiles, setExtraImageFiles] = useState<(File | null)[]>([
    null,
    null,
    null,
  ])
  const pickImage = async (onPick: (uri: string, file: File) => void) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.9,
    })
    if (!result.canceled && result.assets && result.assets.length > 0) {
      const asset = result.assets[0]
      const file: any = {
        uri: asset.uri,
        name: asset.fileName || "image.jpg",
        type: asset.type || "image/jpeg",
      }
      onPick(result.assets[0].uri, file)
    }
  }
  const pickMainImage = async () => {
    await pickImage((uri, file) => {
      setMainImageUri(uri)
      setMainImageFile(file)
    })
  }
  const pickExtraImage = async (index: number) => {
    await pickImage((uri, file) => {
      setExtraImageUris((prev) => {
        const next = [...prev]
        next[index] = uri
        return next
      })
      setExtraImageFiles((prev) => {
        const next = [...prev]
        next[index] = file
        return next
      })
    })
  }

  const clearMainImage = () => {
    setMainImageUri(null)
    setMainImageFile(null)
  }
  const clearExtraImage = (index: number) => {
    setExtraImageUris((prev) => {
      const next = [...prev]
      next[index] = null
      return next
    })
    setExtraImageFiles((prev) => {
      const next = [...prev]
      next[index] = null
      return next
    })
  }
  return {
    mainImageUri,
    mainImageFile,
    extraImageUris,
    pickMainImage,
    pickExtraImage,
    extraImageFiles,
    clearMainImage,
    clearExtraImage,
    setMainImageFile,
    setExtraImageFiles,
  }
}
