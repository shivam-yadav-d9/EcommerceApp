import { useCart } from '@/context/CartContext';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import {
    Card,
    IconButton,
    Paragraph,
    Text,
    Title,
} from 'react-native-paper';

interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartItemProps {
  item: CartItem;
}

export default function CartItemComponent({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleIncrement = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <Card style={styles.card}>
      <View style={styles.content}>
        <Image source={{ uri: item.image }} style={styles.image} />
        
        <View style={styles.details}>
          <Title numberOfLines={2} style={styles.title}>
            {item.title}
          </Title>
          <Paragraph style={styles.price}>
            ${item.price.toFixed(2)} each
          </Paragraph>
          
          <View style={styles.quantityContainer}>
            <IconButton
              icon="minus"
              size={20}
              onPress={handleDecrement}
              disabled={item.quantity <= 1}
              style={styles.quantityButton}
            />
            <Text style={styles.quantity}>{item.quantity}</Text>
            <IconButton
              icon="plus"
              size={20}
              onPress={handleIncrement}
              style={styles.quantityButton}
            />
          </View>
        </View>
        
        <View style={styles.actions}>
          <IconButton
            icon="delete"
            size={24}
            onPress={handleRemove}
            iconColor="#ff4444"
            style={styles.deleteButton}
          />
          <Text style={styles.itemTotal}>
            ${(item.price * item.quantity).toFixed(2)}
          </Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    elevation: 2,
  },
  content: {
    flexDirection: 'row',
    padding: 12,
  },
  image: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
  details: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 16,
    lineHeight: 20,
  },
  price: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  quantityButton: {
    margin: 0,
  },
  quantity: {
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 12,
    minWidth: 20,
    textAlign: 'center',
  },
  actions: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deleteButton: {
    margin: 0,
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6200ee',
    marginTop: 8,
  },
});