import { useState, useEffect } from "react";
import {
  Search,
  CreditCard,
  IndianRupee,
  CheckCircle,
  Clock,
  XCircle,
  Wallet,
} from "lucide-react";
import {
  STORAGE_KEYS,
  formatOrderId,
  readStorage,
  writeStorage,
} from "../../utils/restaurantData";

function Payments() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [orders, setOrders] = useState(() =>
    readStorage(STORAGE_KEYS.ORDERS, [])
  );

  useEffect(() => {
    const loadOrders = () => {
      setOrders(readStorage(STORAGE_KEYS.ORDERS, []));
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

  const getPaymentStatus = (order) => {
    return order.paymentStatus || "Pending";
  };

  const updatePaymentStatus = (id, paymentStatus) => {
    if (paymentStatus === "Failed") {
      const confirmed = window.confirm("Mark this payment as Failed?");
      if (!confirmed) return;
    }

    const updatedOrders = orders.map((order) =>
      String(order.id) === String(id)
        ? { ...order, paymentStatus }
        : order
    );

    if (writeStorage(STORAGE_KEYS.ORDERS, updatedOrders)) {
      setOrders(updatedOrders);

      const latestOrder = readStorage(STORAGE_KEYS.LATEST_ORDER, null);
      if (latestOrder && String(latestOrder.id) === String(id)) {
        writeStorage(STORAGE_KEYS.LATEST_ORDER, {
          ...latestOrder,
          paymentStatus,
        });
      }

      window.dispatchEvent(new Event("ordersUpdated"));
    }
  };

  const getOrderId = (id) => formatOrderId(id);

  const getCustomerName = (order) => {
    return order.customer?.name || order.customerName || "—";
  };

  const getPaymentMethod = (order) => {
    return order.paymentMethod || "—";
  };

  const paymentStats = [
    {
      title: "Total Payments",
      value: orders.length,
      icon: CreditCard,
    },
    {
      title: "Successful",
      value: orders.filter(
        (order) => getPaymentStatus(order) === "Successful"
      ).length,
      icon: CheckCircle,
    },
    {
      title: "Pending",
      value: orders.filter(
        (order) => getPaymentStatus(order) === "Pending"
      ).length,
      icon: Clock,
    },
    {
      title: "Failed",
      value: orders.filter(
        (order) => getPaymentStatus(order) === "Failed"
      ).length,
      icon: XCircle,
    },
  ];

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      getOrderId(order.id)
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      getCustomerName(order)
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      getPaymentMethod(order)
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || getPaymentStatus(order) === status;

    return matchesSearch && matchesStatus;
  });

  const statusStyles = {
    Successful: "bg-emerald-500/10 text-emerald-400",
    Pending: "bg-yellow-500/10 text-yellow-400",
    Failed: "bg-red-500/10 text-red-400",
  };

  const onlineOrders = orders.filter(
    (order) =>
      getPaymentMethod(order).toLowerCase() !== "cash on delivery" &&
      getPaymentMethod(order) !== "—"
  );
  const codOrders = orders.filter(
    (order) => getPaymentMethod(order).toLowerCase() === "cash on delivery"
  );

  const sumTotal = (list) =>
    list.reduce((total, order) => total + Number(order.total || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">
          Payments
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Manage restaurant payments and transactions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {paymentStats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#293638] bg-[#1B2528] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">
                  {item.title}
                </p>

                <div className="rounded-lg bg-[#0B8787]/15 p-3">
                  <Icon size={20} className="text-[#29C7BD]" />
                </div>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-white">
                {item.value}
              </h3>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#293638] bg-[#1B2528] p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <CreditCard className="text-[#29C7BD]" size={24} />

              <div>
                <h3 className="font-semibold text-white">
                  Online Payment
                </h3>

                <p className="text-sm text-gray-400">
                  {onlineOrders.length} orders through UPI / online methods
                </p>
              </div>
            </div>

            <span className="text-lg font-bold text-[#29C7BD]">
              ₹{sumTotal(onlineOrders)}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[#293638] bg-[#1B2528] p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Wallet className="text-[#29C7BD]" size={24} />

              <div>
                <h3 className="font-semibold text-white">
                  Cash on Delivery
                </h3>

                <p className="text-sm text-gray-400">
                  {codOrders.length} orders paid at delivery / restaurant
                </p>
              </div>
            </div>

            <span className="text-lg font-bold text-[#29C7BD]">
              ₹{sumTotal(codOrders)}
            </span>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#293638] bg-[#1B2528]">
        <div className="flex flex-col gap-4 border-b border-[#293638] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-white">
              Payment Transactions
            </h3>

            <p className="mt-1 text-sm text-gray-400">
              View and manage all payment records.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="text"
                placeholder="Search payments..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-[#344448] bg-[#101719] py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-[#29C7BD] sm:w-56"
              />
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-lg border border-[#344448] bg-[#101719] px-4 py-2.5 text-sm text-white outline-none focus:border-[#29C7BD]"
            >
              <option value="All">All Status</option>
              <option value="Successful">Successful</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-[#293638] text-xs uppercase tracking-wider text-gray-400">
                <th className="px-5 py-4 font-medium">Order ID</th>
                <th className="px-5 py-4 font-medium">Customer</th>
                <th className="px-5 py-4 font-medium">Payment Method</th>
                <th className="px-5 py-4 font-medium">Amount</th>
                <th className="px-5 py-4 font-medium">Payment Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => {
                const paymentStatus = getPaymentStatus(order);

                return (
                  <tr
                    key={order.id}
                    className="border-b border-[#293638]/70 transition hover:bg-[#253336]/40"
                  >
                    <td className="px-5 py-4 text-sm font-medium text-[#29C7BD]">
                      {getOrderId(order.id)}
                    </td>

                    <td className="px-5 py-4 text-sm text-white">
                      {getCustomerName(order)}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-300">
                      {getPaymentMethod(order)}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-white">
                      ₹{order.total || 0}
                    </td>

                    <td className="px-5 py-4">
                      <select
                        value={paymentStatus}
                        onChange={(e) =>
                          updatePaymentStatus(
                            order.id,
                            e.target.value
                          )
                        }
                        className={`rounded-full border-0 px-3 py-2 text-xs font-semibold outline-none ${
                          statusStyles[paymentStatus] ||
                          "bg-gray-500/10 text-gray-400"
                        }`}
                      >
                        <option
                          value="Pending"
                          className="bg-[#1B2528] text-white"
                        >
                          Pending
                        </option>

                        <option
                          value="Successful"
                          className="bg-[#1B2528] text-white"
                        >
                          Successful
                        </option>

                        <option
                          value="Failed"
                          className="bg-[#1B2528] text-white"
                        >
                          Failed
                        </option>
                      </select>
                    </td>
                  </tr>
                );
              })}

              {filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-5 py-12 text-center"
                  >
                    <div className="flex flex-col items-center">
                      <IndianRupee
                        size={30}
                        className="text-[#29C7BD]"
                      />

                      <h3 className="mt-4 font-semibold text-white">
                        No Payment Transactions
                      </h3>

                      <p className="mt-2 text-sm text-gray-400">
                        Payment records will appear here once customers
                        start placing orders.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#293638] px-5 py-4">
          <p className="text-xs text-gray-500">
            Showing {filteredOrders.length} of {orders.length} transactions
          </p>
        </div>
      </div>
    </div>
  );
}

export default Payments;