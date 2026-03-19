import { StyleSheet } from "react-native"

module.exports = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  mainbackground: {
    backgroundColor: "#fff",
  },
  redbackground: {
    backgroundColor: "#D30F1D",
  },
  whitebackground: {
    backgroundColor: "#FFFFFF",
  },
  darkRedBackground: {
    backgroundColor: "#6E001C",
  },
  blueBackground: {
    backgroundColor: "#005555",
  },
  lightPurpleBackground: {
    backgroundColor: "#8B3333",
  },
  darkPurpleBackground: {
    backgroundColor: "#6F3C6F",
  },
  greenBackground: {
    backgroundColor: "#064F52",
  },
  defaultText: {
    color: "#002048",
  },
  buttonTextWhite: {
    color: "#F8F5EE",
    fontWeight: "bold",
  },
  buttonTextRed: {
    color: "#D30F1D",
  },
  buttonTextBlack: {
    color: "#000000",
  },
  buttonBorderRadius: {
    borderTopLeftRadius: 24,
  },
  roundButtonBorderRadius: {
    borderRadius: 500,
  },
  mainButton: {
    backgroundColor: "#F59E0B",
    borderRadius: 500,
    paddingHorizontal: 60,
    paddingVertical: 12,
    textAlign: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  iconButton: {
    borderRadius: 500,
    paddingHorizontal: 20,
    paddingVertical: 12,
    textAlign: "center",
    borderWidth: 2,
    borderColor: "#d30f4c",
  },
  iconContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  textInput: {
    color: "#002048",
    borderBottomColor: "#002048",
    borderBottomWidth: 4,
    padding: 5,
    width: "100%",
    fontSize: 20,
  },
  //   Text Styles
  title: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#002048",
  },
  errorText: {
    color: "#D30F1D",
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "#fff",
    color: "#000",
  },
})
