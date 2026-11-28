
import { Heart, Star, Plus, Minus } from "lucide-react";

function ProductCard({
  product,
  quantity,
  onAddToCart,
  onIncreaseQty,
  onDecreaseQty
}) {
  const originalPrice =
    product.discountPercentage
      ? product.price / (1 - product.discountPercentage / 100)
      : null;

  return (
    <div className="w-full max-w-sm rounded-2xl border border-gray-100 bg-white p-2 shadow-sm transition hover:shadow-md">

      {/* Product Image */}
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-gray-100">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain p-3"
        />

        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm">
          <Heart size={17} strokeWidth={1.7} />
        </span>
      </div>

      {/* Product Information */}
      <div className="px-1 pb-1 pt-3">
        <h3 className="truncate text-sm font-semibold text-gray-900">
          {product.title}
        </h3>

        <p className="mt-1 line-clamp-2 min-h-9 text-xs leading-5 text-gray-500">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={13}
                className={
                  star <= Math.round(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }
              />
            ))}
          </div>

          <span className="ml-1 text-xs text-gray-600">
            {product.rating}
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xl font-bold text-gray-950">
            ${product.price.toFixed(2)}
          </span>

          {originalPrice && (
            <>
              <span className="text-xs text-gray-400 line-through">
                ${originalPrice.toFixed(2)}
              </span>

              <span className="rounded-full bg-gray-100 px-2 py-1 text-[10px] font-semibold text-gray-700">
                -{Math.round(product.discountPercentage)}%
              </span>
            </>
          )}
        </div>

        {/* Cart Controls */}
        <div className="mt-3">
          {quantity === 0 ? (
            <button
              onClick={() => onAddToCart(product)}
              className="w-full rounded-full bg-gray-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700"
            >
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center justify-between rounded-full border border-gray-200 bg-gray-50 p-1">
              <button
                onClick={() => onDecreaseQty(product.id)}
                disabled={quantity === 1}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus size={16} />
              </button>

              <span className="text-sm font-semibold text-gray-900">
                {quantity}
              </span>

              <button
                onClick={() => onIncreaseQty(product.id)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-white transition hover:bg-gray-700"
              >
                <Plus size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
