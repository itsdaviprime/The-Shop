
function Cart({
  cart,
  onIncreaseQty,
  onDecreaseQty,
  onRemoveItem,
  onCheckout
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">

      <h1 className="mb-8 text-3xl font-bold text-gray-900">
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white py-16 text-center">
          <p className="text-lg font-medium text-gray-800">
            Your cart is empty
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Add some products to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="h-20 w-20 rounded-xl bg-gray-100 object-contain p-2"
              />

              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  ${item.price.toFixed(2)} each
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => onDecreaseQty(item.id)}
                  disabled={item.quantity === 1}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 disabled:opacity-40"
                >
                  -
                </button>

                <span className="font-medium">
                  {item.quantity}
                </span>

                <button
                  onClick={() => onIncreaseQty(item.id)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <p className="font-semibold text-gray-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="mt-2 text-xs text-gray-500 underline hover:text-red-600"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cart Summary */}
      <div className="mt-8 border-t border-gray-200 pt-6">
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-gray-900">
            Total
          </span>

          <span className="text-2xl font-bold text-gray-950">
            ${total.toFixed(2)}
          </span>
        </div>

        {cart.length > 0 && (
          <button
            type="button"
            onClick={onCheckout}
            className="mt-6 w-full rounded-full bg-gray-950 px-6 py-3 font-medium text-white transition hover:bg-gray-700"
          >
            Complete Checkout
          </button>
        )}
      </div>

    </main>
  );
}

export default Cart;
