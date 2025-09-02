import React from 'react';
import { StyleSheet, Image, Pressable } from 'react-native';
import { Text, View } from './Themed';
import { Product } from '../types';
import { Link } from 'expo-router';

interface ProductListItemProps {
  product: Product;
}

const ProductListItem = ({ product }: ProductListItemProps) => {
  return (
    <Link href={`/product/${product.id}`} asChild>
      <Pressable style={styles.container}>
        <Image 
          source={{ uri: product.image || undefined }} 
          style={styles.image} 
          defaultSource={require('../../assets/images/icon.png')}
        />
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.price}>${product.price}</Text>
      </Pressable>
    </Link>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 20,
    flex: 1,
    maxWidth: '50%',
    marginVertical: 5,
    
  },
  image: {
    width: '100%',
    aspectRatio: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 10,
  },
  price: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
});

export default ProductListItem;