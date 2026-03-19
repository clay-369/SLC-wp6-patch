import HrButton from "@/components/ui/HrButton"
import HrInput from "@/components/ui/HrInput"
import { StyleSheet, View } from "react-native"

type PersonalValues = {
  first_name: string
  last_name: string
  email: string
  username?: string
  password?: string
  confirmPassword?: string
}

type Props = {
  values: PersonalValues
  onChange: (key: keyof PersonalValues, value: string) => void
  onSubmit: () => void
  saving?: boolean
}

export default function PersonalItem({ values, onChange, onSubmit, saving = false }: Props) {
  const update = (key: keyof PersonalValues) => (value: string) => onChange(key, value)

  return (
    <View>
      <View style={localStyles.row}>
        <HrInput
          title="Voornaam"
          options={{
            value: values.first_name || "",
            onChangeText: update("first_name"),
          }}
        />
        <HrInput
          title="Achternaam"
          options={{
            value: values.last_name || "",
            onChangeText: update("last_name"),
          }}
        />
      </View>
      <View style={localStyles.row}>
        <HrInput
          title="Email"
          options={{
            value: values.email || "",
            onChangeText: update("email"),
          }}
        />
        <HrInput
          title="Gebruikersnaam"
          options={{
            value: values.username || "",
            onChangeText: update("username"),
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
