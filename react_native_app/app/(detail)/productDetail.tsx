import { useState } from 'react'
import { View, StyleSheet,} from "react-native";
import BackButton from '@/components/ui/productDetail/BackButton';
import ProductImage from '@/components/ui/productDetail/ProductImage';
import ProductInformation from "@/components/ui/productDetail/ProductInformation";

class Product {
    id : string;
    name: string;
    description: string;
    pakketinfo: string;
    verzending: string;
    mainImage: string;
    voorraad: number;
    constructor({ id, name, description, pakketinfo, verzending, mainImage, voorraad }: { id: string; name: string; description: string; pakketinfo: string; verzending: string; mainImage: string; voorraad: number }) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.pakketinfo = pakketinfo;
        this.verzending = verzending;
        this.mainImage = mainImage;
        this.voorraad = voorraad;
    }
}

export default function ProductDetail() {
    // Sample product data
    const [product] = useState(new Product({
        id: '1',
        name: 'Test Product',
        description: 'Pakket informatie komt hier terecht. Dit is een test product voor weergave.',
        pakketinfo: 'Dit pakket bevat deze producten: ....',
        verzending: 'Verzending duurt 2-3 werkdagen.',
        mainImage: 'https://via.placeholder.com/20x20.png?text=Product+Image',
        voorraad: 1,
    }));
    return (
        <View style={styles.page}>
            <View style={styles.centerContainer}>
                <BackButton onPress={() => {/* goBack hier uiteindelijk */}} />
                <View style={styles.contentRow}>
                    <ProductImage mainImage={product.mainImage} />
                    <ProductInformation product={product}/>
                </View>
            </View>
        </View>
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
})