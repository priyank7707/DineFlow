
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  ShoppingBag,
  ArrowRight,
  Clock,
  Package,
} from "lucide-react";
import Navbar from "../../components/Client/Navbar";
import Footer from "../../components/Client/Footer";
import {
  STORAGE_KEYS,
  formatOrderId,
  readStorage,
} from "../../utils/restaurantData";

function getValidLatestOrder() {
  const latestOrder = readStorage(STORAGE_KEYS.LATEST_ORDER, null);
  if (!latestOrder) return null;

  const customer = readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {});
  if (
    customer.email &&
    latestOrder.customer?.email &&
    latestOrder.customer.email.trim().toLowerCase() !==
      customer.email.trim().toLowerCase()
  ) {
    return null;
  }

  const allOrders = readStorage(STORAGE_KEYS.ORDERS, []);
  const currentOrder = allOrders.find(
    (item) => String(item.id) === String(latestOrder.id)
  );

  return currentOrder || latestOrder;
}

function OrderSuccess() {
  const [order, setOrder] = useState(getValidLatestOrder);

  useEffect(() => {
    const loadOrder = () => {
      setOrder(getValidLatestOrder());
    };

    window.addEventListener("storage", loadOrder);
    window.addEventListener("focus", loadOrder);
    window.addEventListener("ordersUpdated", loadOrder);
    window.addEventListener("customerAuthUpdated", loadOrder);

    return () => {
      window.removeEventListener("storage", loadOrder);
      window.removeEventListener("focus", loadOrder);
      window.removeEventListener("ordersUpdated", loadOrder);
      window.removeEventListener("customerAuthUpdated", loadOrder);
    };
  }, []);

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-400";
      case "confirm":
      case "confirmed":
        return "bg-blue-500/10 text-blue-400";
      case "preparing":
        return "bg-purple-500/10 text-purple-400";
      case "ready to serve":
        return "bg-cyan-500/10 text-cyan-400";
      case "served":
      case "delivered":
      case "completed":
        return "bg-green-500/10 text-green-400";
      case "cancelled":
        return "bg-red-500/10 text-red-400";
      default:
        return "bg-gray-500/10 text-gray-400";
    }
  };

  const status = order?.status || "Pending";

  return (
    <div className="min-h-screen bg-[#101719]">
      <Navbar />

      <section className="flex min-h-[70vh] items-center justify-center px-5 py-16 sm:px-8">
        <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-[#1B2528] p-8 text-center sm:p-12">
          {order ? (
            <>
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#0B8787]/15">
                <CheckCircle size={55} className="text-[#29C7BD]" />
              </div>

              <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-[#29C7BD]">
                Order Placed Successfully
              </p>

              <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                Thank You!
              </h1>

              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-gray-400">
                Your order has been placed successfully. We appreciate your order and look forward to serving you.
              </p>

              <div className="mt-8 rounded-2xl bg-[#101719] p-5 text-left">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-400">Order ID</span>
                  <span className="font-semibold text-white">
                    {formatOrderId(order.id)}
                  </span>
                </div>

                <div className="mt-4 flex justify-between gap-3 text-sm">
                  <span className="text-gray-400">Payment Method</span>
                  <span className="font-semibold text-white">
                    {order.paymentMethod}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="flex items-center gap-2 text-sm text-gray-400">
                    <Clock size={17} />
                    Order Status
                  </span>

                  <span
                    className={`rounded-full px-3 py-1.5 text-sm font-semibold ${getStatusStyle(status)}`}
                  >
                    {status}
                  </span>
                </div>

                <div className="mt-4 flex justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="font-semibold text-gray-300">
                    Total Amount
                  </span>

                  <span className="text-lg font-bold text-[#29C7BD]">
                    ₹{order.total}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Link
                  to="/my-orders"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B8787] px-6 py-3 font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
                >
                  <Package size={18} />
                  Track Order
                </Link>

                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-6 py-3 font-semibold text-gray-300 transition hover:border-[#29C7BD] hover:text-[#29C7BD]"
                >
                  <ShoppingBag size={18} />
                  Continue Shopping
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#0B8787]/15">
                <ShoppingBag size={48} className="text-[#29C7BD]" />
              </div>

              <h1 className="mt-7 text-2xl font-bold text-white sm:text-3xl">
                No Recent Order Found
              </h1>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                Browse our menu to place a new order or view your previous orders.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B8787] px-6 py-3 font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
                >
                  <ShoppingBag size={18} />
                  Browse Menu
                </Link>

                <Link
                  to="/my-orders"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-6 py-3 font-semibold text-gray-300 transition hover:border-[#29C7BD] hover:text-[#29C7BD]"
                >
                  My Orders
                  <ArrowRight size={18} />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default OrderSuccess;
