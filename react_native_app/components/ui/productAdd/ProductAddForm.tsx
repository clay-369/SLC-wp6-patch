import { useState, useEffect } from "react"
import { View, Text, StyleSheet } from "react-native"
import ProductInformation from "./ProductInformation"
import PackageItems from "./PackageItems"
import ProductStockRadius from "./ProductStockRadius"

export type ProductAddFormValues = {
  name: string
  description: string
  stock: number
  delivery_radius: number
  package_items: string[]
  images?: File[]
}

export default function ProductAddForm({
  title,
  description,
  initialValues,
  onChange,
}: {
  title: string
  description?: string
  initialValues: Partial<ProductAddFormValues>
  onChange: (values: ProductAddFormValues) => void
}) {
  const [values, setValues] = useState<ProductAddFormValues>({
    name: initialValues?.name ?? "",
    description: initialValues?.description ?? "",
    package_items: initialValues?.package_items ?? ["", "", ""],
    stock: initialValues?.stock ?? 0,
    delivery_radius: initialValues?.delivery_radius ?? 0,
    images: initialValues?.images ?? [],
  })
  useEffect(() => {
    setValues({
      name: initialValues?.name ?? "",
      description: initialValues?.description ?? "",
      package_items: initialValues?.package_items ?? ["", "", ""],
      stock: initialValues?.stock ?? 0,
      delivery_radius: initialValues?.delivery_radius ?? 0,
    })
  }, [initialValues])
  const update = (patch: Partial<ProductAddFormValues>) => {
    const next = { ...values, ...patch }
    setValues(next)
    onChange?.(next)
  }
  const updateNumeric = (key: "stock" | "delivery_radius", text: string) => {
    const numeric = Number(text)
    update({ [key]: numeric } as Partial<ProductAddFormValues>)
  }
  const updatePackageItem = (index: number, text: string) => {
    const nextItems = [...values.package_items]
    nextItems[index] = text
    update({ package_items: nextItems })
  }
  const addPackageItem = () => {
    update({ package_items: [...values.package_items, ""] })
  }
  const removePackageItem = (index: number) => {
    if (values.package_items.length <= 1) return
    const nextItems = values.package_items.filter((_, i) => i !== index)
    update({ package_items: nextItems })
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubTitle}>
          {description ??
            "Vul de informatie in voor het pakket dat je wilt toevoegen"}
        </Text>
        <ProductInformation
          name={values.name}
          description={values.description}
          onNameChange={(text) => update({ name: text })}
          onDescriptionChange={(text) => update({ description: text })}
        />
        <PackageItems
          items={values.package_items}
          onItemChange={updatePackageItem}
          onAddItem={addPackageItem}
          onRemoveItem={removePackageItem}
        />
        <ProductStockRadius
          stock={values.stock}
          radius={values.delivery_radius}
          onStockChange={(text) => updateNumeric("stock", text)}
          onRadiusChange={(text) => updateNumeric("delivery_radius", text)}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    maxWidth: 520,
    paddingVertical: 8,
  },
  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 20,
    paddingVertical: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  cardSubTitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 20,
  },
})
