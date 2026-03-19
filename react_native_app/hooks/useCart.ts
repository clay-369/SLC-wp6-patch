import { useEffect, useState } from "react"

const API_URL = "http://127.0.0.1:8000"

type BackendCartItem = {
	product_id: number;
	name: string;
	main_image: string;
	voorraad: number;
	quantity: number;
}
type CartResponse = {
	items: BackendCartItem[];
}

export type CartItem = {
	id: number;
	name: string;
	mainImage: string;
	voorraad: number;
	quantity: number;
}

export type CheckoutOrderSummary = {
    id: string;
    title: string;
    status: string;
    items: number;
}

type CheckoutResponse = {
    success: boolean;
    order: CheckoutOrderSummary;
}

type CheckoutFailure = {
	error: string | null;
}
function mapItems(response: CartResponse | null): CartItem[] {
	if (!response?.items) return []
	return response.items.map((item) => ({
		id: item.product_id,
		name: item.name,
		mainImage: item.main_image,
		voorraad: item.voorraad ?? 0,
		quantity: item.quantity ?? 0,
	}))
}

type CartListener = (items: CartItem[]) => void
const cartListeners: Set<CartListener> =
	(globalThis as any).__cart_listeners ??
	((globalThis as any).__cart_listeners = new Set<CartListener>())

export default function useCart() {
	const [items, setItems] = useState<CartItem[]>([])
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)
    const [checkoutLoading, setCheckoutloading] = useState(false)
    const [checkoutError, setCheckoutError] = useState<string | null>(null)

	type AddItemOptions = { onFail?: (msg: string) => void }
	async function fetchCart() {
		setLoading(true)
		setError(null)
		try {
			const res = await fetch(`${API_URL}/api/cart`)
			if (!res.ok) throw new Error("Winkelwagen ko nniet worden geladen")
			const data: CartResponse = await res.json()
			const mapped = mapItems(data)
			setItems(mapped)
			cartListeners.forEach(l => l(mapped))
		} catch (err: any) {
			console.error(err)
			setError(err.message || "Er is een fout opgetreden tijdens het laden van de winkelagen")
		} finally {
			setLoading(false)
		}
	}
	async function addItem(productId: number | string, quantity: number = 1, options?: AddItemOptions) {
		const id = typeof productId === "string" ? parseInt(productId, 10) : productId
		if (!Number.isFinite(id)) {
			console.error("Geen geldig productId voor additem", productId)
			options?.onFail?.("Ongeldig product")
			return
		}
		if (items.length > 0) {
			options?.onFail?.("Je kunt maar 1 product tegelijk in je winkelwagen hebben")
			return
		}
		try {
			const res = await fetch(`${API_URL}/api/cart/items`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ product_id: id, quantity}),
			})
			if (!res.ok) throw new Error("Kon product niet toevoegen aan de winkelwagen")
			const data: CartResponse = await res.json()
			const mapped = mapItems(data)
			setItems(mapped)
			cartListeners.forEach(l => l(mapped))
		} catch (err) {
			console.error("Fout bij toevoegen aan winkelwagen:", err)
			options?.onFail?.("Er is een fout opgetreden bij het toevoegen van het product aan de winkelwagen")
		}
	}
	async function removeItem(productId: number) {
		try {
			const res = await fetch(`${API_URL}/api/cart/items/${productId}`, {
				method: "DELETE",
			})
			if (!res.ok) throw new Error("Kon product niet verwijderen")
			const data: CartResponse = await res.json()
			const mapped = mapItems(data)
			setItems(mapped)
			cartListeners.forEach(l => l(mapped))
		} catch (err) {
			console.error("Fout bij verwijderen uit winkelwagen:", err)
		}
	}
	async function clearCart() {
		try {
			const res = await fetch(`${API_URL}/api/cart`, {
				method: "DELETE",
			})
			if (!res.ok) throw new Error("Kon winkelwagen niet legen")
			const data: CartResponse = await res.json()
			const mapped = mapItems(data)
			setItems(mapped)
			cartListeners.forEach(l => l(mapped))
		} catch (err) {
			console.error("Fout bij legen van winkelwagen:", err)
		}
	}
	useEffect(() => {
		fetchCart()
	}, [])
	useEffect(() => {
		const listener: CartListener = (next) => setItems(next)
		cartListeners.add(listener)
		return () => {
			cartListeners.delete(listener)
		}
	}, [])
	const itemCount = items.reduce((sum, item) => sum + (item.quantity ?? 0), 0)
    async function checkout(deliveryDate?: string | Date): Promise<CheckoutResponse | CheckoutFailure> {
        setCheckoutloading(true)
        setCheckoutError(null)
        try {
            let dateString: string
            if (deliveryDate instanceof Date) {
               	const y = deliveryDate.getFullYear()
				const m = String(deliveryDate.getMonth() + 1).padStart(2, "0")
				const d = String(deliveryDate.getDate()).padStart(2, "0")
				dateString = `${y}-${m}-${d}`
            } else if (typeof deliveryDate === "string" && deliveryDate.length > 0) {
                dateString = deliveryDate
            } else {
                const today = new Date()
                dateString = today.toISOString().split("T")[0]
            }
            let customerId: number | null = null
            if (typeof window !== "undefined") {
                try {
                    const userStr = localStorage.getItem("user")
                    if (userStr) {
                        const user = JSON.parse(userStr)
                        if (typeof user?.customer_id === "number") {
                            customerId = user.customer_id
                        }
                    }
                } catch (e) {
                    console.error("Fout bij uitlezen van gebruiker uit de llocalstorage:", e)
                }
            }
            const res = await fetch(`${API_URL}/api/cart/checkout`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    delivery_date: dateString,
                    customer_id: customerId,
                })
            })
            if (!res.ok) {
				try {
					const errBody = await res.json()
					const errMsg = (errBody && typeof errBody.detail === "string") ? errBody.detail : null
					setCheckoutError(errMsg)
					return {error: errMsg}
				} catch (e) {
					setCheckoutError(null)
					return {error: null}
				}
			}
            const data: CheckoutResponse = await res.json()
            setItems([])
			cartListeners.forEach(l => l([]))
            return data
        } catch (err: any) {
            console.error("Fout bij bevestigen van bestelling:", err)
            setCheckoutError(null)
			return {error: null}
        } finally {
            setCheckoutloading(false)
        }
    }

    return {
		items,
		loading,
		error,
		itemCount,
		fetchCart,
		addItem,
		removeItem,
		clearCart,
        checkoutLoading,
        checkoutError,
        checkout,
	}
}
