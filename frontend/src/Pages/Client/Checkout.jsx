
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import Navbar from "../../components/Client/Navbar";
import Footer from "../../components/Client/Footer";
import {
  STORAGE_KEYS,
  generateId,
  readStorage,
  writeStorage,
} from "../../utils/restaurantData";

function Checkout() {
  const navigate = useNavigate();

  const customer = readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {});
  const cart = readStorage(STORAGE_KEYS.CART, []);

  const [formData, setFormData] = useState({
    name: customer.name || "",
    email: customer.email || "",
    phone: customer.phone || "",
    address: customer.address || "",
  });

  const [paymentMethod, setPaymentMethod] = useState(
    "Cash on Delivery"
  );

  const [error, setError] = useState("");

  const subtotal = cart.reduce(
    (total, item) =>
      total +
      Number(item.price) *
        Number(item.quantity || item.qty || 1),
    0
  );

  const deliveryFee = 40;
  const total = subtotal + deliveryFee;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]:
        name === "phone" ? value.replace(/\D/g, "") : value,
    });

    setError("");
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!customer.email) {
      alert("Please login to place your order.");
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty.");
      navigate("/cart");
      return;
    }

    if (!formData.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (
      formData.email.trim().toLowerCase() !==
      customer.email.trim().toLowerCase()
    ) {
      setError("Please use your registered email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone.trim())) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!formData.address.trim()) {
      setError("Please enter your delivery address.");
      return;
    }

    const order = {
      id: generateId(),
      customerId: customer.id || customer.email,
      customer: {
        name: formData.name.trim(),
        email: customer.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
      },
      items: cart,
      subtotal,
      deliveryFee,
      total,
      paymentMethod,
      paymentStatus: "Pending",
      status: "Pending",
      orderDate: new Date().toISOString(),
    };

    const orders = readStorage(STORAGE_KEYS.ORDERS, []);

    writeStorage(STORAGE_KEYS.ORDERS, [...orders, order]);
    writeStorage(STORAGE_KEYS.LATEST_ORDER, order);

    localStorage.removeItem(STORAGE_KEYS.CART);

    window.dispatchEvent(new Event("ordersUpdated"));
    window.dispatchEvent(new Event("cartUpdated"));

    navigate("/order-success");
  };

  const inputStyle =
    "w-full rounded-xl border border-gray-700 bg-[#101719] py-3 pl-11 pr-4 text-white outline-none transition focus:border-[#29C7BD]";

  return (
    <div className="min-h-screen bg-[#101719] text-white">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Checkout
        </h1>

        <p className="mt-2 text-gray-400">
          Complete your order details.
        </p>

        {!customer.email ? (
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#1B2528] px-6 py-14 text-center">
            <UserRound
              size={48}
              className="mx-auto mb-4 text-[#29C7BD]"
            />

            <h2 className="text-xl font-semibold">
              Please Login First
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm text-gray-400">
              Login to your account to complete your order checkout.
            </p>

            <Link
              to="/login"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B8787] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
            >
              Login Now
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : cart.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-[#1B2528] p-8 text-center">
            <ShoppingBag
              size={48}
              className="mx-auto mb-4 text-[#29C7BD]"
            />

            <h2 className="text-xl font-semibold">
              Your cart is empty
            </h2>

            <Link
              to="/menu"
              className="mt-5 inline-block rounded-xl bg-[#0B8787] px-6 py-3"
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handlePlaceOrder}
            className="mt-8 grid items-start gap-8 lg:grid-cols-3"
          >
            <div className="space-y-6 lg:col-span-2">
              <div className="rounded-2xl border border-gray-700 bg-[#1B2528] p-5 sm:p-6">
                <h2 className="mb-6 text-xl font-semibold">
                  Delivery Information
                </h2>

                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm text-gray-300">
                      Full Name
                    </label>

                    <div className="relative">
                      <UserRound
                        size={19}
                        className="absolute left-4 top-3.5 text-gray-400"
                      />

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className={inputStyle}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-gray-300">
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={19}
                        className="absolute left-4 top-3.5 text-gray-400"
                      />

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        readOnly
                        placeholder="Enter your email"
                        className={`${inputStyle} cursor-not-allowed text-gray-400`}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-gray-300">
                      Phone Number
                    </label>

                    <div className="relative">
                      <Phone
                        size={19}
                        className="absolute left-4 top-3.5 text-gray-400"
                      />

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        maxLength={10}
                        className={inputStyle}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-gray-300">
                      Delivery Address
                    </label>

                    <div className="relative">
                      <MapPin
                        size={19}
                        className="absolute left-4 top-3.5 text-gray-400"
                      />

                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Enter your complete address"
                        rows={4}
                        className={inputStyle}
                        required
                      />
                    </div>
                  </div>
                </div>

                {error && (
                  <p className="mt-4 text-sm text-red-400">
                    {error}
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-gray-700 bg-[#1B2528] p-5 sm:p-6">
                <h2 className="mb-5 flex items-center gap-3 text-xl font-semibold">
                  <CreditCard className="text-[#29C7BD]" />
                  Payment Method
                </h2>

                <div className="space-y-3">
                  {["Cash on Delivery", "UPI"].map((method) => (
                    <label
                      key={method}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                        paymentMethod === method
                          ? "border-[#29C7BD] bg-[#0B8787]/10"
                          : "border-gray-700"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={paymentMethod === method}
                        onChange={(e) =>
                          setPaymentMethod(e.target.value)
                        }
                        className="accent-[#29C7BD]"
                      />

                      <span>{method}</span>
                    </label>
                  ))}
                </div>

                {paymentMethod === "UPI" && (
                  <p className="mt-3 text-xs leading-5 text-gray-400">
                    UPI payment is currently in demo mode. No real
                    payment will be processed.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-700 bg-[#1B2528] p-5 sm:p-6">
              <h2 className="mb-5 flex items-center gap-3 text-xl font-semibold">
                <ShoppingBag className="text-[#29C7BD]" />
                Order Summary
              </h2>

              <div className="space-y-4">
                {cart.map((item, index) => (
                  <div
                    key={item.id || index}
                    className="flex justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="wrap-break-word font-medium">{item.name}</p>

                      <p className="text-sm text-gray-400">
                        Qty: {item.quantity || item.qty || 1}
                      </p>
                    </div>

                    <p className="shrink-0">
                      ₹
                      {Number(item.price) *
                        Number(item.quantity || item.qty || 1)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="my-5 border-t border-gray-700" />

              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>
              </div>

              <div className="my-5 border-t border-gray-700" />

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>

                <span className="text-[#29C7BD]">
                  ₹{total}
                </span>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-xl bg-[#0B8787] py-3 font-semibold transition hover:bg-[#29C7BD] hover:text-[#101719]"
              >
                Place Order
              </button>

              <Link
                to="/cart"
                className="mt-4 block text-center text-sm text-gray-400 hover:text-[#29C7BD]"
              >
                Back to Cart
              </Link>
            </div>
          </form>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Checkout;
