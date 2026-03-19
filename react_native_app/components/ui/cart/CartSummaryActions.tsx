import { StyleSheet, Text, TouchableOpacity, View} from 'react-native';
export type  CartSummaryActionsProps = {
    onConfirm: () => void;
    onContinueShopping: () => void;
}

export default function CartSummaryActions({ onConfirm, onContinueShopping }: CartSummaryActionsProps) {
    return (
        <View style={styles.section}>
            <TouchableOpacity style={[styles.button, styles.primaryButton]} activeOpacity={0.9} onPress={onConfirm}>
                <Text style={[styles.buttonText, styles.primaryButtonText]}>
                    Bevestig Bestelling
                </Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, styles.secondaryButton]} activeOpacity={0.9} onPress={onContinueShopping}>
                <Text style={[styles.buttonText, styles.secondaryButtonText]}>
                    Verder Winkelen
                </Text>
            </TouchableOpacity>
        </View>

    )
}

const styles = StyleSheet.create({
    section: {
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        paddingTop: 12,
        marginTop: 12,
    },
    button: {
        paddingVertical: 14,
        paddingHorizontal: 12,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 3,

    },
    buttonText: {
        fontSize: 15,
        fontWeight: '600',
    },
    primaryButton: {
        backgroundColor: "#F59E0B",
    },
    primaryButtonText: {
        color: "#FFFFFF",
    },
    secondaryButton: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#D1D5DB",
        shadowOpacity: 0.5,
    },
    secondaryButtonText: {
        color: "#374151",
    },
})