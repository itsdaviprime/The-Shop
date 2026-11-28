
import { useState, useEffect } from "react";
import { getProducts } from "../services/productApi";
import ProductList from "../components/ProductList";

function Home({ cart, onAddToCart, onIncreaseQty, onDecreaseQty }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts()
      .then((result) => {
        setProducts(result);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Discover Products
        </h1>

        <p className="mt-2 text-gray-500">
          Find something you love.
        </p>
      </div>

      <ProductList
        products={products}
        cart={cart}
        onAddToCart={onAddToCart}
        onIncreaseQty={onIncreaseQty}
        onDecreaseQty={onDecreaseQty}
      />
    </main>
  );
}

export default Home;
