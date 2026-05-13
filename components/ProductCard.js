import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ProductCard({ product, onPress }) {
  return (
    <View style={styles.card}>

      <Text style={styles.title}>
        {product.title}
      </Text>

      <Text>
        ${product.price}
      </Text>

      <Button
        title="Ver detalle"
        onPress={onPress}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    margin: 10,
    borderRadius: 10,
  },

  title: {
    fontWeight: 'bold',
    marginBottom: 10,
  },
});