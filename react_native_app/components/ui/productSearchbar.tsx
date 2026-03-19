import { View, TextInput, StyleSheet } from 'react-native';

type ProductSearchBarProps = {
    value: string;
    onChange: (text: string) => void;
    placeholder?: string;
}

export function ProductSearchBar({value, onChange, placeholder }: ProductSearchBarProps) {
    return (
        <View style={styles.wrapper}>
            <TextInput style={styles.input} value={value} onChangeText={onChange} placeholder={placeholder ?? "Zoek pakketen..."} placeholderTextColor={"#F59E0B99"} autoCorrect={false} autoCapitalize="none" />
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        width: "100%",
        alignItems: "center",
        marginBottom: 16,
    },
    input: {
        width: "100%",
        height: 50,
        borderWidth: 2,
        borderColor: "#F59E0B",
        borderTopLeftRadius: 8,
        borderBottomLeftRadius: 8,
        paddingHorizontal: 14,
        backgroundColor: "#FFF",
        fontSize: 16,
        color: "#11181C",
    }
})