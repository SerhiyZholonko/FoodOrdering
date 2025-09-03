import { View, Text, Image, StyleSheet } from "react-native";
import React from "react";
import { useLocalSearchParams } from "expo-router";
import products from "../../../assets/data/products";
import { Stack } from "expo-router";

const ProductDetailsScreen = () => {
    const { id } = useLocalSearchParams();
    
    const product = products.find((p) => p.id.toString() === id);

    if (!product) {
        return (
            <View style={styles.container}>
                <Text>Product not found</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
             <Stack.Screen options={{ title: product.name }} />

            <Image 
                source={{ uri: product.image || undefined }} 
                style={styles.image}
                defaultSource={require('../../../assets/images/icon.png')}
            />
            <Text style={styles.title}>{product.name}</Text>
            <Text style={styles.price}>${product.price}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        flex: 1,
        padding: 20,
    },
    image: {
        width: '100%',
        aspectRatio: 1,
        alignSelf: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginVertical: 10,
    },
    price: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#007AFF',
    },
});

export default ProductDetailsScreen;