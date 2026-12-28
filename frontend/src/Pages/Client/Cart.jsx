
import { useState, useEffect } from "react";
import {
  ShoppingCart,
  ArrowRight,
  Utensils,
  Plus,
  Minus,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Client/Navbar";
import Footer from "../../components/Client/Footer";
import {
  STORAGE_KEYS,
  getCartItemKey,
  readStorage,
  writeStorage,
} from "../../utils/restaurantData";

function normalizeCart(items) {
  return items.map((item) => ({
    ...item,
    quantity: Math.max(1, Number(item.quantity || item.qty) || 1),
    price: Number(item.price) || 0,
  }));
}

function Cart() {
  const [cart, setCart] = useState(() =>
    normalizeCart(readStorage(STORAGE_KEYS.CART, []))
  );

  useEffect(() => {
    const syncCart = () => {
      setCart(normalizeCart(readStorage(STORAGE_KEYS.CART, [])));
    };

    window.addEventListener("storage", syncCart);
    window.addEventListener("cartUpdated", syncCart);

    return () => {
      window.removeEventListener("storage", syncCart);
      window.removeEventListener("cartUpdated", syncCart);
    };
  }, []);

  const updateCart = (updater) => {
    setCart((prev) => {
      const next = updater(prev);
      writeStorage(STORAGE_KEYS.CART, next, "cartUpdated");
      return next;
    });
  };

  const increaseQuantity = (itemKey) => {
    updateCart((prev) =>
      prev.map((item) =>
        getCartItemKey(item) === itemKey
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (itemKey) => {
    updateCart((prev) =>
      prev
        .map((item) =>
          getCartItemKey(item) === itemKey
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (itemKey) => {
    updateCart((prev) =>
      prev.filter((item) => getCartItemKey(item) !== itemKey)
    );
  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#101719]">
      <Navbar />

      <section className="px-4 py-10 sm:px-6 sm:py-14 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#29C7BD] sm:text-sm">
              Your Selection
            </p>

            <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Shopping Cart
            </h1>

            <p className="mt-3 text-sm text-gray-400 sm:text-base">
              Review your selected food items before checkout.
            </p>
          </div>

          {cart.length === 0 ? (
            <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-white/5 bg-[#1B2528] px-4 py-10 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#0B8787]/15 text-[#29C7BD]">
                <ShoppingCart size={36} />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-white">
                Your Cart is Empty
              </h2>

              <p className="mt-3 max-w-md text-sm leading-6 text-gray-400">
                You haven't added any food items to your cart yet.
              </p>

              <Link
                to="/menu"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B8787] px-6 py-3 font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
              >
                <Utensils size={18} />
                Explore Menu
                <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
              <div className="space-y-4 lg:col-span-2">
                {cart.map((item) => {
                  const itemKey = getCartItemKey(item);

                  return (
                  <div
                    key={itemKey}
                    className="rounded-2xl border border-white/5 bg-[#1B2528] p-4 sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-11 w-11 shrink-0 rounded-xl object-cover sm:h-12 sm:w-12"
                          />
                        ) : (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B8787]/15 text-[#29C7BD] sm:h-12 sm:w-12">
                            <Utensils size={22} />
                          </div>
                        )}

                        <div className="min-w-0">
                          <h3 className="break-words text-base font-bold text-white sm:text-lg">
                            {item.name}
                          </h3>

                          <p className="mt-1 text-xs text-[#29C7BD] sm:text-sm">
                            {item.category}
                          </p>

                          <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                            ₹{item.price} per item
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(itemKey)}
                        className="shrink-0 rounded-lg p-2 text-red-400 transition hover:bg-red-500/10"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={19} />
                      </button>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/5 pt-4">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(itemKey)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white transition hover:bg-[#0B8787]"
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          <Minus size={16} />
                        </button>

                        <span className="min-w-6 text-center font-semibold text-white">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() => increaseQuantity(itemKey)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B8787] text-white transition hover:bg-[#29C7BD]"
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <p className="text-base font-bold text-[#29C7BD] sm:text-lg">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>
                  </div>
                  );
                })}
              </div>

              <div className="h-fit rounded-2xl border border-white/5 bg-[#1B2528] p-5 sm:p-6">
                <h2 className="text-xl font-bold text-white">
                  Cart Summary
                </h2>

                <div className="my-5 border-t border-white/10" />

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Total Items</span>

                  <span className="font-semibold text-white">
                    {totalItems}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-sm text-gray-400">Subtotal</span>

                  <span className="text-xl font-bold text-[#29C7BD]">
                    ₹{totalAmount}
                  </span>
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  Delivery fee (₹40) will be added at checkout.
                </p>

                <Link
                  to="/checkout"
                  className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#0B8787] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719] sm:text-base"
                >
                  Proceed to Checkout
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/menu"
                  className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-gray-300 transition hover:border-[#29C7BD] hover:text-[#29C7BD]"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Cart;
