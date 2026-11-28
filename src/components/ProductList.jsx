
import ProductCard from "./ProductCard";

function ProductList({
  products,
  cart,
  onAddToCart,
  onIncreaseQty,
  onDecreaseQty
}) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => {
        const cartItem = cart.find(
          (item) => item.id === product.id
        );

        return (
          <ProductCard
            key={product.id}
            product={product}
            quantity={cartItem ? cartItem.quantity : 0}
            onAddToCart={onAddToCart}
            onIncreaseQty={onIncreaseQty}
            onDecreaseQty={onDecreaseQty}
          />
        );
      })}
    </div>
  );
}

export default ProductList;
