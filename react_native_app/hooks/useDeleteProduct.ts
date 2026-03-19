export default async function useDeleteProduct(package_id: number) {
  try {
    const response = await fetch(
      "http://localhost:8000/api/products/" + package_id,
      {
        method: "Delete",
        headers: {
          "Content-Type": "application/json",
        },
      }
    )

    const data = await response.json()
    if (!response.ok) {
      return {
        success: false,
        message:
          data.message ||
          "Er ging iets mis bij het verwijderen van het product",
      }
    }
    return {
      success: true,
      message: "Product succesvol verwijderd",
    }
  } catch (error) {
    console.error("Fout bij toevoegen van het product error:", error)
    return {
      success: false,
      message: "Er ging iets mis bij het toevoegen van het product",
    }
  }
}
