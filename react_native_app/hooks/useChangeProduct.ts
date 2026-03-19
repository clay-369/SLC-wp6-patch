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
  images: imageFile[] | string[] | null[]
}
export default async function useChangeProduct(id: number, foodpack: Product) {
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
  try {
    console.log("Product foodpack:", foodpack)
    const formData = new FormData()
    formData.append("name", foodpack.name)
    formData.append("description", foodpack.description)
    formData.append("stock", foodpack.stock.toString())
    formData.append("delivery_radius", foodpack.delivery_radius.toString())
    foodpack.package_items.forEach((item) => {
      formData.append("package_items", item)
    })
    for (const file of foodpack.images) {
      if (file === null) {
        continue
      }

      const response = await fetch(file.uri)
      const blob = await response.blob()
      formData.append("images", blob, file.name)
    }
    console.log("FormData prepared:", formData)
    const response = await fetch("http://localhost:8000/api/products/" + id, {
      method: "Put",
      headers: {
        Accept: "application/json",
      },
      body: formData,
    })

    const data = await response.json()
    if (!response.ok) {
      return {
        success: false,
        message:
          data.message || "Er ging iets mis bij het aanpassen van het product",
      }
    }
    return {
      success: true,
      message: "Pakket succesvol aangepast",
    }
  } catch (error) {
    console.error("Fout bij toevoegen van het product error:", error)
    return {
      success: false,
      message: "Er ging iets mis bij het toevoegen van het product",
    }
  }
}
