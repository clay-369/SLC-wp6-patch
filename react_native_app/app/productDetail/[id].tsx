import { View, StyleSheet, ActivityIndicator, Text, useWindowDimensions } from 'react-native';
import { useEffect, useRef, useState } from 'react'
import Toast from '@/components/ui/toast';
import BackButton from '@/components/ui/productDetail/BackButton'
import ProductImage from '@/components/ui/productDetail/ProductImage'
import ProductInformation from "@/components/ui/productDetail/ProductInformation";
import ProtectedRoute from '@/components/ProtectedRoute';
import { useLocalSearchParams, useRouter } from "expo-router"
import useProduct from '@/hooks/useProducts';

export default function ProductDetailPage() {
    const params = useLocalSearchParams() as Record<string, any>;
    const router = useRouter();
    const id = params?.id ? String(params.id) : undefined;
    const { product, loading, error } = useProduct(id);
    const { width } = useWindowDimensions();
    const isSmall = width < 925
    const [feedback, setFeedback] = useState<string | null>(null)
    const timerRef = useRef<any>(null)

    const showFeedback = (msg: string) => {
        if (timerRef.current) clearTimeout(timerRef.current)
        setFeedback(msg)
        timerRef.current = setTimeout(() => setFeedback(null), 2500)
    }
    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current)
        }
    }, [])

    return (
        <ProtectedRoute>
            <View style={styles.page}>
                {feedback && (
                    <Toast message={feedback} success={false} />
                )}
                <View style={[styles.centerContainer, isSmall && styles.centerContainerSmall]}>
                    <BackButton onPress={() => { router.back()}} />
                    {loading && <ActivityIndicator size="large" color="#F59E0B" style={{ marginTop: 20 }} />}
                    {error && <Text style={{color: 'red', marginTop: 12}}>{error}</Text>}
                    {product &&
                        <View style={[styles.contentRow, isSmall && styles.contentRowSmall]}>
                            <View style={isSmall ? styles.leftColSmall : undefined}>
                                <ProductImage mainImage={product.mainImage} />
                            </View>
                            <View style={isSmall ? styles.rightColSmall : undefined}>
                                <ProductInformation product={product} onFeedback={showFeedback}/>
                            </View>
                        </View>
                    }
                </View>
            </View>
        </ProtectedRoute>
    )
}


const styles = StyleSheet.create({
    page: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    centerContainer: {
        width: '100%',
        maxWidth: 1100,
        paddingHorizontal: 32,
        paddingVertical: 40,
    },
    contentRow: {
        flexDirection: 'row',
        gap: 64,
        width: '100%',
        alignItems: 'flex-start'
    },
    centerContainerSmall: {
        paddingHorizontal: 16,
        paddingVertical: 20,
        alignItems: "center",
    },
    contentRowSmall: {
        flexDirection: 'column',
        gap: 24,
        alignItems: 'center',
        width: "100%",
    },
    leftColSmall: {
        width: "100%",
        maxWidth: 520,
        alignItems: "center",
    },
    rightColSmall: {
        width: "100%",
        maxWidth: 520,
    },
})