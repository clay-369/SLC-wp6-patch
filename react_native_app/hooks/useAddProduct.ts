type imageFile = {
  uri: string
  name: string
  type: string
}
type Product = {
  name: string
  description: string
  stock: number
  delivery_radius: number
  package_items: string[]
  images: imageFile[]
}
export default async function useAddProduct(
  foodpack: Product,
  foodpack_id: number,
) {
  if (
    !foodpack.name ||
    !foodpack.description ||
    !foodpack.stock ||
    foodpack.package_items.length === 0
  ) {
    return {
      success: false,
      message: "Voer een naam, beschrijving, pakket onderdelen en voorraad in",
    }
  }
  if (foodpack.delivery_radius < 0) {
    return {
      success: false,
      message: "Voer een geldige bezorgradius in",
    }
  }
  if (foodpack.stock < 0) {
    return {
      success: false,
      message: "Voer een geldige voorraad in",
    }
  }
  if (foodpack.images[0] === null) {
    return {
      success: false,
      message: "Upload een main afbeelding",
    }
  }

  try {
    const formData = new FormData()
    formData.append("name", foodpack.name)
    formData.append("description", foodpack.description)
    formData.append("stock", foodpack.stock.toString())
    formData.append("delivery_radius", foodpack.delivery_radius.toString())
    foodpack.package_items.forEach((item) => {
      formData.append("package_items", item)
    })
    formData.append("foodbank_id", foodpack_id.toString())

    for (const file of foodpack.images) {
      if (!file) continue
      const response = await fetch(file.uri)
      const blob = await response.blob()
      formData.append("images", blob, file.name)
    }

    const response = await fetch("http://localhost:8000/api/products", {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: formData,
    })

    const data = await response.json()

    return {
      success: true,
      message: "Product succesvol toegevoegd",
    }
  } catch (error) {
    console.error("Fout bij toevoegen van het product error:", error)
    return {
      success: false,
      message: "Er ging iets mis bij het toevoegen van het product",
    }
  }
}
