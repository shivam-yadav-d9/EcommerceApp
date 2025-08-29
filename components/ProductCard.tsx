import { useCart } from '@/context/CartContext';
import { Product } from '@/services/api';
import React from 'react';
import { Alert, Image, StyleSheet, View } from 'react-native';
import {
    Button,
    Card,
    Paragraph,
    Title,
} from 'react-native-paper';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    Alert.alert('Success', `${product.title} added to cart!`);
  };

  return (
    <Card style={styles.card}>
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: product.image }} 
          style={styles.image} 
          resizeMode="contain"
        />
      </View>
      <Card.Content style={styles.content}>
        <Title numberOfLines={2} style={styles.title}>
          {product.title}
        </Title>
        <Paragraph style={styles.price}>
          ${product.price.toFixed(2)}
        </Paragraph>
        <Paragraph numberOfLines={2} style={styles.description}>
          {product.description}
        </Paragraph>
      </Card.Content>
      <Card.Actions style={styles.actions}>
        <Button
          mode="contained"
          onPress={handleAddToCart}
          style={styles.button}
          compact
        >
          Add to Cart
        </Button>
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    maxWidth: '47%',
  },
  imageContainer: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    height: 120,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: 12,
    minHeight: 120,
  },
  title: {
    fontSize: 14,
    lineHeight: 18,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6200ee',
    marginTop: 4,
  },
  description: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  actions: {
    padding: 8,
  },
  button: {
    flex: 1,
  },
});