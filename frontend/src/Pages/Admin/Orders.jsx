
import { useState, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  Clock,
  IndianRupee,
  Eye,
} from "lucide-react";
import {
  STORAGE_KEYS,
  formatDisplayDate,
  formatOrderId,
  isPaidOrServedOrder,
  readStorage,
  writeStorage,
} from "../../utils/restaurantData";

const statuses = [
  "Pending",
  "Confirm",
  "Preparing",
  "Ready to Serve",
  "Served",
  "Cancelled",
];

const statusStyles = {
  Pending: "bg-yellow-500/10 text-yellow-400",
  Confirm: "bg-blue-500/10 text-blue-400",
  Preparing: "bg-purple-500/10 text-purple-400",
  "Ready to Serve": "bg-cyan-500/10 text-cyan-400",
  Served: "bg-emerald-500/10 text-emerald-400",
  Cancelled: "bg-red-500/10 text-red-400",
};

function Orders() {
  const [orders, setOrders] = useState(() =>
    readStorage(STORAGE_KEYS.ORDERS, [])
  );
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const loadOrders = () => {
      const savedOrders = readStorage(STORAGE_KEYS.ORDERS, []);
      setOrders(savedOrders);

      setSelectedOrder((prev) => {
        if (!prev) return null;
        return (
          savedOrders.find(
            (order) => String(order.id) === String(prev.id)
          ) || null
        );
      });
    };

    window.addEventListener("focus", loadOrders);
    window.addEventListener("storage", loadOrders);
    window.addEventListener("ordersUpdated", loadOrders);

    return () => {
      window.removeEventListener("focus", loadOrders);
      window.removeEventListener("storage", loadOrders);
      window.removeEventListener("ordersUpdated", loadOrders);
    };
  }, []);

  const updateStatus = (id, status) => {
    if (status === "Cancelled") {
      const confirmed = window.confirm(
        "Are you sure you want to cancel this order?"
      );
      if (!confirmed) return;
    }

    const updatedOrders = orders.map((order) =>
      String(order.id) === String(id)
        ? { ...order, status }
        : order
    );

    writeStorage(STORAGE_KEYS.ORDERS, updatedOrders);
    setOrders(updatedOrders);

    const latestOrder = readStorage(STORAGE_KEYS.LATEST_ORDER, null);

    if (
      latestOrder &&
      String(latestOrder.id) === String(id)
    ) {
      writeStorage(STORAGE_KEYS.LATEST_ORDER, {
        ...latestOrder,
        status,
      });
    }

    setSelectedOrder((prev) =>
      prev && String(prev.id) === String(id)
        ? { ...prev, status }
        : prev
    );

    window.dispatchEvent(new Event("ordersUpdated"));
  };

  const getOrderItems = (items = []) => {
    if (!Array.isArray(items)) return "";

    return items
      .map((item) => item.name || item.title || item.foodName || "Item")
      .join(", ");
  };

  const getQuantity = (items = []) => {
    if (!Array.isArray(items)) return 0;

    return items.reduce(
      (total, item) =>
        total + Number(item.quantity || item.qty || 1),
      0
    );
  };

  const getDate = (date) => formatDisplayDate(date, "—");

  const getOrderId = (id) => formatOrderId(id);

  const filteredOrders = orders.filter((order) => {
    const customerName =
      order.customer?.name || order.customerName || "";

    const orderId = getOrderId(order.id);

    const matchesSearch =
      orderId.toLowerCase().includes(search.toLowerCase()) ||
      customerName.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filter === "All" || (order.status || "Pending") === filter;

    return matchesSearch && matchesStatus;
  });

  const stats = [
    {
      label: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
    },
    {
      label: "Pending Orders",
      value: orders.filter(
        (order) => (order.status || "Pending") === "Pending"
      ).length,
      icon: Clock,
    },
    {
      label: "Preparing Orders",
      value: orders.filter(
        (order) => order.status === "Preparing"
      ).length,
      icon: ShoppingBag,
    },
    {
      label: "Total Revenue",
      value: `₹${orders
        .filter(isPaidOrServedOrder)
        .reduce(
          (total, order) => total + Number(order.total || 0),
          0
        )}`,
      icon: IndianRupee,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">
          Orders Overview
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Manage customer orders and track their status.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-700 bg-[#1B2528] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">
                  {stat.label}
                </p>

                <Icon size={20} className="text-[#29C7BD]" />
              </div>

              <h3 className="mt-3 text-2xl font-bold text-white">
                {stat.value}
              </h3>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-gray-700 bg-[#1B2528] p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search order ID or customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-700 bg-[#101719] py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-[#0B8787]"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-gray-700 bg-[#101719] px-4 py-2.5 text-sm text-white outline-none focus:border-[#0B8787]"
          >
            <option value="All">All Status</option>

            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead>
              <tr className="border-b border-gray-700 text-sm text-gray-400">
                <th className="px-4 py-4 font-medium">Order ID</th>
                <th className="px-4 py-4 font-medium">Customer</th>
                <th className="px-4 py-4 font-medium">Items</th>
                <th className="px-4 py-4 font-medium">Quantity</th>
                <th className="px-4 py-4 font-medium">Date</th>
                <th className="px-4 py-4 font-medium">Amount</th>
                <th className="px-4 py-4 font-medium">Status</th>
                <th className="px-4 py-4 text-right font-medium">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => {
                const status = order.status || "Pending";

                return (
                  <tr
                    key={order.id}
                    className="border-b border-gray-700/70 text-sm last:border-0"
                  >
                    <td className="px-4 py-4 font-medium text-[#29C7BD]">
                      {getOrderId(order.id)}
                    </td>

                    <td className="px-4 py-4 text-white">
                      {order.customer?.name ||
                        order.customerName ||
                        "—"}
                    </td>

                    <td className="max-w-48 truncate px-4 py-4 text-gray-400">
                      {getOrderItems(order.items)}
                    </td>

                    <td className="px-4 py-4 text-white">
                      {getQuantity(order.items)}
                    </td>

                    <td className="px-4 py-4 text-gray-400">
                      {getDate(order.orderDate)}
                    </td>

                    <td className="px-4 py-4 text-white">
                      ₹{order.total || 0}
                    </td>

                    <td className="px-4 py-4">
                      <select
                        value={status}
                        onChange={(e) =>
                          updateStatus(order.id, e.target.value)
                        }
                        className={`rounded-full border-0 px-3 py-1.5 text-xs font-medium outline-none ${
                          statusStyles[status] ||
                          "bg-gray-500/10 text-gray-400"
                        }`}
                      >
                        {statuses.map((item) => (
                          <option
                            key={item}
                            value={item}
                            className="bg-[#1B2528] text-white"
                          >
                            {item}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-4 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="text-[#29C7BD] hover:text-white"
                        title="View Order"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="py-10 text-center text-gray-400"
                  >
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 border-t border-gray-700 pt-4">
          <p className="text-xs text-gray-500">
            Showing {filteredOrders.length} of {orders.length} orders
          </p>
        </div>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-gray-700 bg-[#1B2528] p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                Order Details
              </h2>

              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <p className="text-gray-400">
                Order ID:{" "}
                <span className="text-[#29C7BD]">
                  {getOrderId(selectedOrder.id)}
                </span>
              </p>

              <p className="text-gray-400">
                Customer:{" "}
                <span className="text-white">
                  {selectedOrder.customer?.name ||
                    selectedOrder.customerName ||
                    "—"}
                </span>
              </p>

              <p className="text-gray-400">
                Email:{" "}
                <span className="text-white">
                  {selectedOrder.customer?.email || "—"}
                </span>
              </p>

              <p className="text-gray-400">
                Phone:{" "}
                <span className="text-white">
                  {selectedOrder.customer?.phone || "—"}
                </span>
              </p>

              <p className="text-gray-400">
                Address:{" "}
                <span className="text-white">
                  {selectedOrder.customer?.address || "—"}
                </span>
              </p>

              <div>
                <p className="text-gray-400">Items:</p>
                <div className="mt-2 space-y-1.5 rounded-xl bg-[#101719] p-3">
                  {Array.isArray(selectedOrder.items) &&
                  selectedOrder.items.length > 0 ? (
                    selectedOrder.items.map((item, idx) => {
                      const qty = Number(item.quantity || item.qty || 1);
                      return (
                        <div
                          key={item.id || `${item.name}-${idx}`}
                          className="flex justify-between gap-2 text-xs text-gray-200"
                        >
                          <span>
                            {item.name || item.title || "Item"} × {qty}
                          </span>
                          <span className="shrink-0 font-medium text-[#29C7BD]">
                            ₹{Number(item.price || 0) * qty}
                          </span>
                        </div>
                      );
                    })
                  ) : (
                    <span className="text-xs text-gray-400">—</span>
                  )}
                </div>
              </div>

              <p className="text-gray-400">
                Quantity:{" "}
                <span className="text-white">
                  {getQuantity(selectedOrder.items)}
                </span>
              </p>

              <p className="text-gray-400">
                Date:{" "}
                <span className="text-white">
                  {getDate(selectedOrder.orderDate)}
                </span>
              </p>

              <p className="text-gray-400">
                Payment:{" "}
                <span className="text-white">
                  {selectedOrder.paymentMethod || "—"}
                </span>
              </p>

              <p className="text-gray-400">
                Amount:{" "}
                <span className="text-white">
                  ₹{selectedOrder.total || 0}
                </span>
              </p>

              <p className="text-gray-400">
                Status:{" "}
                <span className="text-[#29C7BD]">
                  {selectedOrder.status || "Pending"}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              className="mt-6 w-full rounded-lg bg-[#0B8787] py-2.5 text-sm font-semibold text-white hover:bg-[#096f70]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
