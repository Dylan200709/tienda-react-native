import React from 'react';

import {
  View,
  Text,
  FlatList,
} from 'react-native';

export default function CartScreen({ cart }) {

  return (
    <View style={{ flex: 1, padding: 20 }}>

      <Text style={{ fontSize: 22 }}>
        Carrito
      </Text>

      <FlatList
        data={cart}

        keyExtractor={(item, index) =>
          index.toString()
        }

        renderItem={({ item }) => (
          <View style={{ marginVertical: 10 }}>

            <Text>
              {item.title}
            </Text>

            <Text>
              ${item.price}
            </Text>

          </View>
        )}
      />

    </View>
  );
}