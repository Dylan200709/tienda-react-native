import React from 'react';

import {
  View,
  Text,
  Button,
  StyleSheet,
} from 'react-native';

export default function DetailScreen({
  route,
  setCart,
  cart,
}) {

  const { product } = route.params;

  const addToCart = () => {
    setCart([...cart, product]);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        {product.title}
      </Text>

      <Text>
        ${product.price}
      </Text>

      <Text>
        {product.description}
      </Text>

      <Button
        title="Agregar al carrito"
        onPress={addToCart}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});