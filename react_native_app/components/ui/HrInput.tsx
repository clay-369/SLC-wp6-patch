import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native"
let globalStyles = require("@/units/stylesheet")

export default function HrInput({
  title,
  placeholder,
  options,
  style,
}: {
  title: string
  placeholder?: string
  options?: TextInputProps
  style?: any
}) {
  return (
    <View style={[localStyles.container, style]}>
      <Text style={[localStyles.title]}>{title}</Text>
      <TextInput style={[globalStyles.textInput]} {...options} />
    </View>
  )
}

const localStyles = StyleSheet.create({
  container: {
    flexDirection: "column",
    width: 200,
    color: "#002048",
  },
  title: {
    fontSize: 16,
    color: "#002048",
  },
})
