import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Button,
} from 'react-native';

import ProductCard from '../components/ProductCard';

export default function HomeScreen({ navigation }) {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {

    fetch('https://fakestoreapi.com/products')

      .then((response) => response.json())

      .then((data) => {
        setProducts(data);
        setLoading(false);
      })

      .catch(() => {
        setError('Error al cargar productos');
        setLoading(false);
      });
  };

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  if (error !== '') {
    return <Text>{error}</Text>;
  }

  return (
    <View style={{ flex: 1 }}>

      <Button
        title="Ir al carrito"
        onPress={() => navigation.navigate('Cart')}
      />

      <FlatList
        data={products}

        keyExtractor={(item) => item.id.toString()}

        renderItem={({ item }) => (
          <ProductCard
            product={item}

            onPress={() =>
              navigation.navigate('Detail', {
                product: item,
              })
            }
          />
        )}
      />

    </View>
  );
}