
import { NavLink, Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

function Navbar({ cart, cartCount, cartTotal }) {
  return (
    <nav className="sticky top-0 z-50 flex w-full items-center justify-center border-b border-gray-100 bg-white/90 px-6 py-5 backdrop-blur-md">

      {/* Center Navigation */}
      <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-white p-1 shadow-sm">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `rounded-full px-6 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "bg-gray-100 text-gray-950"
                : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `rounded-full px-6 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "bg-gray-100 text-gray-950"
                : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
            }`
          }
        >
          Cart
        </NavLink>
      </div>

      {/* Floating Cart Button and Preview */}
      <div className="group absolute right-6">

        <button
          type="button"
          aria-label={`Shopping cart with ${cartCount} items`}
          className="relative flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition hover:bg-gray-50"
        >
          <ShoppingBag size={19} strokeWidth={1.7} />

          {/* Cart Quantity Badge */}
          {cartCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-gray-950 px-1 text-[10px] font-semibold text-white">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          )}
        </button>

        {/* Cart Preview Dropdown */}
        <div className="invisible absolute right-0 top-full mt-3 w-80 translate-y-2 rounded-2xl border border-gray-200 bg-white p-4 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">
              Your Cart
            </h3>

            <span className="text-xs text-gray-500">
              {cartCount} items
            </span>
          </div>

          {cart.length === 0 ? (
            <p className="py-6 text-center text-sm text-gray-500">
              Your cart is empty.
            </p>
          ) : (
            <>
              <div className="max-h-64 space-y-3 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">

                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-12 w-12 rounded-lg bg-gray-100 object-contain p-1"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900">
                        {item.title}
                      </p>

                      <p className="text-xs text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <p className="text-sm font-semibold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>

                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4">
                <span className="text-sm text-gray-500">
                  Subtotal
                </span>

                <span className="font-bold text-gray-950">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
            </>
          )}

          <Link
            to="/cart"
            className="mt-4 block w-full rounded-full bg-gray-950 px-4 py-3 text-center text-sm font-medium text-white transition hover:bg-gray-700"
          >
            {cart.length === 0 ? "View Cart" : "Checkout"}
          </Link>

        </div>
      </div>

    </nav>
  );
}

export default Navbar;
