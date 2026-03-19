import HrButton from "@/components/ui/HrButton"
import HrInput from "@/components/ui/HrInput"
import { StyleSheet, View } from "react-native"

type AddressValues = {
  street: string
  city: string
  house_number: string
  post_code: string
}

type Props = {
  values: AddressValues
  onChange: (key: keyof AddressValues, value: string) => void
  onSubmit: () => void
  saving?: boolean
}

export default function LocationItem({ values, onChange, onSubmit, saving = false }: Props) {
  const update = (key: keyof AddressValues) => (value: string) => onChange(key, value)

  return (
    <View>
      <View style={localStyles.row}>
        <HrInput
          title="Straatnaam"
          options={{
            value: values.street || "",
            onChangeText: update("street"),
          }}
        />
        <HrInput
          title="Woonplaats"
          options={{
            value: values.city || "",
            onChangeText: update("city"),
          }}
        />
      </View>
      <View style={localStyles.row}>
        <HrInput
          title="Huisnummer"
          options={{
            value: values.house_number || "",
            onChangeText: update("house_number"),
          }}
        />
        <HrInput
          title="Postcode"
          options={{
            value: values.post_code || "",
            onChangeText: update("post_code"),
          }}
        />
      </View>
      <HrButton
        text={saving ? "Opslaan..." : "Opslaan"}
        onToggle={onSubmit}
        response={() => {}}
        style={{ marginTop: 12 }}
      />
    </View>
  )
}

const localStyles = StyleSheet.create({
  container: {
    margin: 16,
    backgroundColor: "#fff",
  },
  card: {
    backgroundColor: "#f0f7f7",
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  userInfo: {
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#f0f7f7",
  },
  row: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginBottom: 10,
  },
})
