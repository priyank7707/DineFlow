
import { useEffect, useState } from "react";
import {
  Package,
  Clock,
  IndianRupee,
  ShoppingBag,
  CalendarCheck,
  ArrowRight,
  Utensils,
  ClipboardList,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Client/Navbar";
import Footer from "../../components/Client/Footer";
import {
  STORAGE_KEYS,
  formatDisplayDate,
  formatOrderId,
  readStorage,
} from "../../utils/restaurantData";

function CustomerDashboard() {
  const [customer, setCustomer] = useState(() =>
    readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {})
  );

  const [customerOrders, setCustomerOrders] = useState([]);
  const [customerBookings, setCustomerBookings] = useState([]);

  useEffect(() => {
    const loadDashboardData = () => {
      const loggedInCustomer = readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {});

      setCustomer(loggedInCustomer);

      const email = loggedInCustomer.email?.trim().toLowerCase();

      if (!email) {
        setCustomerOrders([]);
        setCustomerBookings([]);
        return;
      }

      const allOrders = readStorage(STORAGE_KEYS.ORDERS, []);
      const allBookings = readStorage(STORAGE_KEYS.BOOKINGS, []);

      setCustomerOrders(
        allOrders.filter(
          (order) => order.customer?.email?.trim().toLowerCase() === email
        )
      );

      setCustomerBookings(
        allBookings.filter(
          (booking) => booking.email?.trim().toLowerCase() === email
        )
      );
    };

    loadDashboardData();

    window.addEventListener("focus", loadDashboardData);
    window.addEventListener("storage", loadDashboardData);
    window.addEventListener("ordersUpdated", loadDashboardData);
    window.addEventListener("bookingsUpdated", loadDashboardData);
    window.addEventListener("customerAuthUpdated", loadDashboardData);

    return () => {
      window.removeEventListener("focus", loadDashboardData);
      window.removeEventListener("storage", loadDashboardData);
      window.removeEventListener("ordersUpdated", loadDashboardData);
      window.removeEventListener("bookingsUpdated", loadDashboardData);
      window.removeEventListener("customerAuthUpdated", loadDashboardData);
    };
  }, []);

  const latestOrder = [...customerOrders].sort(
    (a, b) =>
      new Date(b.orderDate || 0).getTime() -
      new Date(a.orderDate || 0).getTime()
  )[0];

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "border-amber-500/20 bg-amber-500/10 text-amber-400";
      case "confirm":
      case "confirmed":
        return "border-purple-500/20 bg-purple-500/10 text-purple-400";
      case "preparing":
        return "border-blue-500/20 bg-blue-500/10 text-blue-400";
      case "ready to serve":
        return "border-orange-500/20 bg-orange-500/10 text-orange-400";
      case "served":
      case "delivered":
      case "completed":
        return "border-emerald-500/20 bg-emerald-500/10 text-emerald-400";
      case "cancelled":
        return "border-red-500/20 bg-red-500/10 text-red-400";
      default:
        return "border-gray-500/20 bg-gray-500/10 text-gray-400";
    }
  };

  const dashboardCards = [
    {
      title: "My Orders",
      value: customerOrders.length,
      description: "View your order history",
      icon: ShoppingBag,
      link: "/my-orders",
    },
    {
      title: "My Bookings",
      value: customerBookings.length,
      description: "Manage your reservations",
      icon: CalendarCheck,
      link: "/my-bookings",
    },
    {
      title: "Track Order",
      value: latestOrder?.status || "No Order",
      description: "Check your latest order status",
      icon: Package,
      link: "/my-orders",
    },
  ];

  return (
    <div className="min-h-screen bg-[#101719] text-white">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
        {!customer.email ? (
          <div className="rounded-2xl border border-white/10 bg-[#1B2528] px-6 py-16 text-center">
            <Utensils size={48} className="mx-auto mb-4 text-[#29C7BD]" />

            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              Please Login First
            </h1>

            <p className="mx-auto mt-3 max-w-md text-sm text-gray-400">
              Login to access your customer dashboard, orders, and table bookings.
            </p>

            <Link
              to="/login"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B8787] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
            >
              Login Now
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
        <div className="space-y-8">

          <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#1B2528]">
            <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#0B8787]/20 to-transparent" />

            <div className="relative flex flex-col justify-between gap-7 p-6 sm:p-8 lg:flex-row lg:items-center lg:p-10">
              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#29C7BD]/20 bg-[#0B8787]/10 px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#29C7BD]" />
                  <span className="text-xs font-semibold tracking-wide text-[#29C7BD]">
                    CUSTOMER DASHBOARD
                  </span>
                </div>

                <h1 className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                  Welcome back, {customer.name || "Customer"}!
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400 sm:text-base">
                  Manage your orders, track your reservations and enjoy a
                  seamless dining experience with DineFlow.
                </p>

                <Link
                  to="/menu"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0B8787] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
                >
                  Explore Menu
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="hidden h-36 w-36 shrink-0 items-center justify-center rounded-full border border-[#29C7BD]/15 bg-[#0B8787]/10 lg:flex">
                <Utensils size={65} strokeWidth={1.2} className="text-[#29C7BD]" />
              </div>
            </div>
          </section>

          <section>
            <div className="mb-5">
              <div className="flex items-center gap-2">
                <TrendingUp size={19} className="text-[#29C7BD]" />
                <h2 className="text-lg font-bold text-white sm:text-xl">
                  Account Overview
                </h2>
              </div>

              <p className="mt-1 text-sm text-gray-400">
                Quick access to your account activities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {dashboardCards.map((card) => {
                const Icon = card.icon;

                return (
                  <Link
                    key={card.title}
                    to={card.link}
                    className="group rounded-xl border border-white/10 bg-[#1B2528] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#29C7BD]/40 hover:bg-[#202D30] sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-400">
                          {card.title}
                        </p>

                        <h3 className="mt-3 break-words text-2xl font-bold text-white">
                          {card.value}
                        </h3>
                      </div>

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B8787]/15 text-[#29C7BD] transition group-hover:bg-[#0B8787]/25">
                        <Icon size={22} />
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <p className="text-xs text-gray-400">
                        {card.description}
                      </p>

                      <ArrowRight
                        size={17}
                        className="shrink-0 text-[#29C7BD] transition group-hover:translate-x-1"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          <section>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <ClipboardList size={19} className="text-[#29C7BD]" />
                  <h2 className="text-lg font-bold text-white sm:text-xl">
                    Recent Order
                  </h2>
                </div>

                <p className="mt-1 text-sm text-gray-400">
                  Keep an eye on your latest order.
                </p>
              </div>

              {latestOrder && (
                <Link
                  to="/my-orders"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#29C7BD] transition hover:text-white"
                >
                  View All Orders
                  <ArrowRight size={16} />
                </Link>
              )}
            </div>

            {latestOrder ? (
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#1B2528]">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5 sm:p-6">
                  <div>
                    <p className="text-xs font-medium tracking-wider text-gray-400">
                      ORDER REFERENCE
                    </p>

                    <h3 className="mt-2 text-lg font-bold text-white">
                      {formatOrderId(latestOrder.id)}
                    </h3>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                      latestOrder.status
                    )}`}
                  >
                    {latestOrder.status || "Pending"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B8787]/15 text-[#29C7BD]">
                      <Clock size={20} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Order Date</p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {formatDisplayDate(latestOrder.orderDate, "Not available")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B8787]/15 text-[#29C7BD]">
                      <IndianRupee size={20} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Total Amount</p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        ₹{latestOrder.total ?? 0}
                      </p>
                    </div>
                  </div>
                </div>

                {latestOrder.items?.length > 0 && (
                  <div className="border-t border-white/10 px-5 py-5 sm:px-6">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Order Summary
                    </p>

                    <div className="space-y-3">
                      {latestOrder.items.slice(0, 3).map((item, index) => {
                        const quantity = Number(item.quantity || item.qty || 1);

                        return (
                          <div
                            key={item.id || `${item.name}-${index}`}
                            className="flex items-center justify-between gap-3 text-sm"
                          >
                            <span className="text-gray-300">
                              {item.name} <span className="text-gray-500">× {quantity}</span>
                            </span>

                            <span className="shrink-0 font-medium text-white">
                              ₹{Number(item.price) * quantity}
                            </span>
                          </div>
                        );
                      })}

                      {latestOrder.items.length > 3 && (
                        <p className="pt-1 text-xs text-gray-500">
                          +{latestOrder.items.length - 3} more items
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-3 border-t border-white/10 bg-[#172124] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div>
                    <p className="text-xs text-gray-400">
                      Need to check your order progress?
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      View your latest order status.
                    </p>
                  </div>

                  <Link
                    to="/my-orders"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B8787] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
                  >
                    Track Order
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-white/10 bg-[#1B2528] px-5 py-12 text-center sm:py-14">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#0B8787]/15 text-[#29C7BD]">
                  <Package size={27} />
                </div>

                <h3 className="mt-4 font-semibold text-white">
                  No Orders Yet
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-400">
                  You haven't placed any orders yet. Explore our menu and
                  discover your favourite dishes.
                </p>

                <Link
                  to="/menu"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0B8787] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
                >
                  Browse Menu
                  <ArrowRight size={17} />
                </Link>
              </div>
            )}
          </section>

        </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default CustomerDashboard;
