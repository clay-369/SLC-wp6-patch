import { useEffect, useState } from "react"
const API_URL = "http://127.0.0.1:8000"

type BackendProduct = {
  package_id: string
  name: string
  description: string
  stock: number
  delivery_radius: number
  package_items: string[]
  images: string[]
  kind: string[]
  organisations: string[]
  regions: string[]
}

type Product = {
  id: string
  name: string
  description: string
  pakketinfo: string[]
  verzending: string
  bezorgradius?: number
  mainImage: string
  voorraad: number
  images: string[]
}

export default function useProduct(id?: string) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    async function fetchProduct() {
      if (!id) return
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`${API_URL}/api/products/${id}`)
        if (!res.ok) throw new Error("Failed to fetch product")
        const data: BackendProduct = await res.json()
        if (cancelled) return
        const mappedProduct: Product = {
          id: data.package_id,
          name: data.name,
          description: data.description,
          pakketinfo: data.package_items,
          bezorgradius: data.delivery_radius,
          verzending:
            data.verzending ??
            (data.delivery_radius
              ? `Bezorging binnen ${data.delivery_radius}km. Dit kan 1-2 werkdagen duren`
              : "Verzending informatie: 1-2 werkdagen"),
          mainImage:
            data.images && data.images.length > 0
              ? "http://localhost:8000" + data.images[0]
              : "https://via.placeholder.com/300x200.png?text=Product",
          voorraad: data.stock ?? 0,
          images: data.images.map((image) => "http://localhost:8000" + image),
        }
        setProduct(mappedProduct)
      } catch (err: any) {
        console.error(err)
        if (!cancelled) setError(err.message || "Kon product niet laden")
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchProduct()
    return () => {
      cancelled = true
    }
  }, [id])
  return { product, loading, error }
}
