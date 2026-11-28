
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";

function getSavedCart() {
  try {
    const savedCart = localStorage.getItem("the-shop-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
}

function App() {
  const [cart, setCart] = useState(getSavedCart);

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("the-shop-cart", JSON.stringify(cart));
  }, [cart]);

  // Count all items, including quantities
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate cart total
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function addToCart(product) {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  }

  function increaseQty(id) {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decreaseQty(id) {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }

  function removeItem(id) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  }

  // Fake checkout: clear the cart
  function checkout() {
    setCart([]);
  }

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Navbar
        cart={cart}
        cartCount={cartCount}
        cartTotal={cartTotal}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              cart={cart}
              onAddToCart={addToCart}
              onIncreaseQty={increaseQty}
              onDecreaseQty={decreaseQty}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              onIncreaseQty={increaseQty}
              onDecreaseQty={decreaseQty}
              onRemoveItem={removeItem}
              onCheckout={checkout}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
