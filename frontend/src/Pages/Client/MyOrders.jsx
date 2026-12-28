
import { useState, useEffect } from "react";
import {
  Package,
  CalendarDays,
  CreditCard,
  Clock,
  XCircle,
  ArrowRight,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Client/Navbar";
import Footer from "../../components/Client/Footer";

function MyOrders() {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(() =>
    JSON.parse(localStorage.getItem("customerAuth") || "{}")
  );

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const loadOrders = () => {
      const loggedInCustomer = JSON.parse(
        localStorage.getItem("customerAuth") || "{}"
      );

      setCustomer(loggedInCustomer);

      if (!loggedInCustomer.email) {
        setOrders([]);
        return;
      }

      const allOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      const customerOrders = allOrders.filter(
        (order) =>
          order.customer?.email?.trim().toLowerCase() ===
          loggedInCustomer.email.trim().toLowerCase()
      );

      setOrders(customerOrders);
    };

    loadOrders();

    window.addEventListener("focus", loadOrders);
    window.addEventListener("storage", loadOrders);
    window.addEventListener("ordersUpdated", loadOrders);

    return () => {
      window.removeEventListener("focus", loadOrders);
      window.removeEventListener("storage", loadOrders);
      window.removeEventListener("ordersUpdated", loadOrders);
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

  const getPaymentStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "successful":
        return "text-green-400";
      case "failed":
        return "text-red-400";
      default:
        return "text-yellow-400";
    }
  };

  const handleCancelOrder = (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    const loggedInCustomer = JSON.parse(
      localStorage.getItem("customerAuth") || "{}"
    );

    if (!loggedInCustomer.email) {
      navigate("/login");
      return;
    }

    const allOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    const updatedOrders = allOrders.map((order) => {
      const sameCustomer =
        order.customer?.email?.trim().toLowerCase() ===
        loggedInCustomer.email.trim().toLowerCase();

      if (
        String(order.id) === String(id) &&
        sameCustomer &&
        order.status?.toLowerCase() === "pending"
      ) {
        return {
          ...order,
          status: "Cancelled",
        };
      }

      return order;
    });

    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    const updatedCustomerOrders = updatedOrders.filter(
      (order) =>
        order.customer?.email?.trim().toLowerCase() ===
        loggedInCustomer.email.trim().toLowerCase()
    );

    setOrders(updatedCustomerOrders);

    const latestOrder = JSON.parse(
      localStorage.getItem("latestOrder") || "null"
    );

    if (
      latestOrder &&
      String(latestOrder.id) === String(id) &&
      latestOrder.customer?.email?.trim().toLowerCase() ===
        loggedInCustomer.email.trim().toLowerCase()
    ) {
      localStorage.setItem(
        "latestOrder",
        JSON.stringify({
          ...latestOrder,
          status: "Cancelled",
        })
      );
    }

    window.dispatchEvent(new Event("ordersUpdated"));
  };

  return (
    <div className="min-h-screen bg-[#101719] text-white">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
        <div className="mb-8">
          <h1 className="text-2xl font-bold sm:text-3xl">
            My Orders
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Track and manage your food orders.
          </p>
        </div>

        {!customer.email ? (
          <div className="rounded-2xl border border-white/10 bg-[#1B2528] px-6 py-16 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#0B8787]/20">
              <Package size={38} className="text-[#29C7BD]" />
            </div>

            <h2 className="text-xl font-semibold">
              Please Login First
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-400">
              Login to your account to view your orders.
            </p>

            <Link
              to="/login"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B8787] px-6 py-3 text-sm font-semibold transition hover:bg-[#29C7BD] hover:text-[#101719]"
            >
              Login Now
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#1B2528] px-6 py-16 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#0B8787]/20">
              <Package size={38} className="text-[#29C7BD]" />
            </div>

            <h2 className="text-xl font-semibold">
              No Orders Yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-400">
              You haven't placed any orders yet. Explore our
              menu and order your favourite food.
            </p>

            <Link
              to="/menu"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B8787] px-6 py-3 text-sm font-semibold transition hover:bg-[#29C7BD] hover:text-[#101719]"
            >
              Explore Menu
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.slice().reverse().map((order) => {
              const status = order.status || "Pending";
              const paymentStatus = order.paymentStatus || "Pending";

              const subtotal =
                order.subtotal ??
                order.items?.reduce(
                  (total, item) =>
                    total +
                    Number(item.price) *
                      Number(item.quantity || item.qty || 1),
                  0
                ) ??
                0;

              const deliveryFee = order.deliveryFee ?? 0;

              return (
                <article
                  key={order.id}
                  className="rounded-2xl border border-white/10 bg-[#1B2528] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <p className="text-sm text-gray-400">
                        Order ID
                      </p>

                      <h2 className="mt-1 font-semibold text-[#29C7BD]">
                        {order.id}
                      </h2>
                    </div>

                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${getStatusStyle(status)}`}
                    >
                      <Clock size={16} />
                      {status}
                    </span>
                  </div>

                  <div className="grid gap-4 py-5 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                      <CalendarDays
                        className="text-[#29C7BD]"
                        size={20}
                      />

                      <div>
                        <p className="text-xs text-gray-400">
                          Order Date
                        </p>

                        <p className="mt-1 text-sm">
                          {order.orderDate
                            ? new Date(order.orderDate).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                }
                              )
                            : "N/A"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <CreditCard
                        className="text-[#29C7BD]"
                        size={20}
                      />

                      <div>
                        <p className="text-xs text-gray-400">
                          Payment Method
                        </p>

                        <p className="mt-1 text-sm">
                          {order.paymentMethod || "N/A"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <CreditCard
                        className="text-[#29C7BD]"
                        size={20}
                      />

                      <div>
                        <p className="text-xs text-gray-400">
                          Payment Status
                        </p>

                        <p
                          className={`mt-1 text-sm font-semibold ${getPaymentStatusStyle(paymentStatus)}`}
                        >
                          {paymentStatus}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <h3 className="mb-3 font-semibold">
                      Ordered Items
                    </h3>

                    <div className="space-y-3">
                      {order.items?.map((item, index) => {
                        const quantity = Number(
                          item.quantity || item.qty || 1
                        );

                        return (
                          <div
                            key={index}
                            className="flex justify-between gap-3 text-sm"
                          >
                            <p className="text-gray-300">
                              {item.name} × {quantity}
                            </p>

                            <p className="font-medium">
                              ₹{Number(item.price) * quantity}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">
                        Subtotal
                      </span>

                      <span>₹{subtotal}</span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">
                        Delivery Fee
                      </span>

                      <span>₹{deliveryFee}</span>
                    </div>

                    <div className="flex justify-between border-t border-white/10 pt-3">
                      <span className="font-semibold">
                        Total Amount
                      </span>

                      <span className="text-lg font-bold text-[#29C7BD]">
                        ₹{order.total ?? subtotal + deliveryFee}
                      </span>
                    </div>
                  </div>

                  {status.toLowerCase() === "pending" && (
                    <div className="mt-5 flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleCancelOrder(order.id)}
                        className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 px-4 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
                      >
                        <XCircle size={17} />
                        Cancel Order
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default MyOrders;
