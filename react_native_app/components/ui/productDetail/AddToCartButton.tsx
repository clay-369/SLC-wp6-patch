import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function AddToCartButton({ onPress, disabled = false }: { onPress?: () => void; disabled?: boolean }) {
    return (
        <TouchableOpacity style={[styles.button, disabled && styles.buttonDisabled]} activeOpacity={disabled ? 1 : 0.8} onPress={disabled ? undefined : onPress} disabled={disabled}>
            <Text style={[styles.buttonText, disabled && styles.buttonTextDisabled]}>In winkelwagen</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        marginTop: 24,
        backgroundColor: '#F59E0B',
        borderRadius: 12,
        paddingVertical: 16,
        paddingHorizontal: 40,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    buttonDisabled: {
        backgroundColor: '#E5E7EB',
        shadowOpacity: 0,
        elevation: 0,
    },
    buttonTextDisabled: {
        color: '#9CA3AF',
    }

});
