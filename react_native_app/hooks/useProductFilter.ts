import { useState, useEffect } from "react";
import type { ProductFilters } from "@/components/ui/productFilter"

const API_URL = "http://127.0.0.1:8000"

type FilterOptions = {
    soorten: string[]
    organisaties: string[]
    regio: string[]
}
export function useProductFilter() {
    const [filters, setFilters] = useState<ProductFilters>({
        soorten: [],
        organisaties: [],
        regio: [],
    })
    const [options, setOptions] = useState<FilterOptions>({
        soorten: [],
        organisaties: [],
        regio: [],
    })
    const [loadingOptions, setLoadingOptions] = useState(false)
    const [optionsError, setOptionsError] = useState<string | null>(null)
    useEffect(() => {
        let cancelled = false
        async function fetchOptions() {
            setLoadingOptions(true)
            setOptionsError(null)
            try {
                const res = await fetch(`${API_URL}/api/products/filters`)
                if (!res.ok) throw new Error("Failed to fetch filter options")
                const data = await res.json()
                if (cancelled) return
                setOptions({
                    soorten: data.soorten || [],
                    organisaties: data.organisaties || [],
                    regio: data.regio || [],
                })
            } catch (err: any) {
                if (!cancelled) setOptionsError(err.message || "Kon filters niet laden")
            } finally {
                if (!cancelled) setLoadingOptions(false)
            }
        }
        fetchOptions()
        return () => {
            cancelled = true
        }
    }, [])



    return { filters, setFilters, options, loadingOptions, optionsError }
}