import React, { useState } from 'react';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  const [cart, setCart] = useState([]);

  return (
    <AppNavigator
      cart={cart}
      setCart={setCart}
    />
  );
}