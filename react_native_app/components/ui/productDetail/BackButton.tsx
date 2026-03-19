import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons'

interface BackButtonProps {
    onPress: () => void;
}

export default function BackButton({ onPress }: BackButtonProps) {
    return (
        <TouchableOpacity style={styles.backRow} onPress={onPress} activeOpacity={0.07}>
            <MaterialIcons name="arrow-back-ios" size={24} color="#F59E0B"></MaterialIcons>
            <Text style={styles.backText}>Ga Terug</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    backRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    backText: {
        fontSize: 16,
        color: '#F59E0B',
        marginLeft: 6,
    },
})