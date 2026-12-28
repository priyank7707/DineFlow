import { useEffect, useState } from "react";
import {
  IndianRupee,
  ShoppingBag,
  TrendingUp,
  CalendarDays,
  ChartColumn,
} from "lucide-react";
import {
  STORAGE_KEYS,
  formatDisplayDate,
  formatOrderId,
  readStorage,
} from "../../utils/restaurantData";

function getTodayDateString() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;
}

function getCurrentMonthString() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

function toLocalDateKey(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate()
  ).padStart(2, "0")}`;
}

function Reports() {
  const [activeTab, setActiveTab] = useState("Daily");
  const [selectedDate, setSelectedDate] = useState(getTodayDateString);
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonthString);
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

  const filteredOrders = orders.filter((order) => {
    if (order.status === "Cancelled") return false;
    if (activeTab === "All") return true;

    const dateKey = toLocalDateKey(order.orderDate);
    if (!dateKey) return false;

    if (activeTab === "Daily") {
      return !selectedDate || dateKey === selectedDate;
    }

    return !selectedMonth || dateKey.startsWith(selectedMonth);
  });

  const totalRevenue = filteredOrders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );
  const totalOrders = filteredOrders.length;
  const averageOrderValue =
    totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

  const reportCards = [
    {
      title: "Total Revenue",
      value: `₹${totalRevenue}`,
      icon: IndianRupee,
    },
    {
      title: "Total Orders",
      value: totalOrders,
      icon: ShoppingBag,
    },
    {
      title: "Average Order Value",
      value: `₹${averageOrderValue}`,
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Sales Reports</h2>
        <p className="mt-1 text-sm text-gray-400">
          Track your restaurant's sales and performance.
        </p>
      </div>

      <div className="flex flex-col gap-4 rounded-xl border border-white/5 bg-[#1B2528] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-semibold text-white">Report Period</h3>
          <p className="mt-1 text-sm text-gray-400">
            Select a period to view sales reports.
          </p>
        </div>

        <div className="flex rounded-lg bg-[#101719] p-1">
          {["Daily", "Monthly", "All"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-md px-5 py-2 text-sm font-medium transition ${
                activeTab === tab
                  ? "bg-[#0B8787] text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab !== "All" && (
        <div className="flex flex-col gap-3 rounded-xl border border-white/5 bg-[#1B2528] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-white">
              {activeTab === "Daily" ? "Select Date" : "Select Month"}
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              Choose the {activeTab === "Daily" ? "date" : "month"} for your report.
            </p>
          </div>

          <input
            type={activeTab === "Daily" ? "date" : "month"}
            value={activeTab === "Daily" ? selectedDate : selectedMonth}
            onChange={(e) =>
              activeTab === "Daily"
                ? setSelectedDate(e.target.value)
                : setSelectedMonth(e.target.value)
            }
            className="rounded-lg border border-white/10 bg-[#101719] px-3 py-2 text-sm text-gray-300 outline-none focus:border-[#29C7BD]"
          />
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {reportCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl border border-white/5 bg-[#1B2528] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{card.title}</p>
                <div className="rounded-lg bg-[#0B8787]/15 p-3">
                  <Icon size={21} className="text-[#29C7BD]" />
                </div>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-white">
                {card.value}
              </h3>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-white/5 bg-[#1B2528] p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-[#0B8787]/15 p-3">
            <ChartColumn size={22} className="text-[#29C7BD]" />
          </div>

          <div>
            <h3 className="font-semibold text-white">
              {activeTab === "All"
                ? "All-Time Sales Report"
                : `${activeTab} Sales Report`}
            </h3>
            <p className="text-sm text-gray-400">
              {activeTab === "Daily"
                ? "View your daily sales performance."
                : activeTab === "Monthly"
                  ? "View your monthly sales performance."
                  : "View all non-cancelled order revenue."}
            </p>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="mt-6 flex min-h-64 flex-col items-center justify-center rounded-lg border border-dashed border-white/10">
            <CalendarDays size={36} className="text-gray-500" />

            <p className="mt-3 font-medium text-gray-300">
              No {activeTab} Sales Data Available
            </p>

            <p className="mt-1 text-center text-sm text-gray-500">
              Sales reports will appear here once non-cancelled orders match this period.
            </p>
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-gray-400">
                  <th className="px-4 py-3 font-medium">Order ID</th>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Payment</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.slice().reverse().map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-white/5 last:border-0"
                  >
                    <td className="px-4 py-3.5 font-medium text-[#29C7BD]">
                      {formatOrderId(order.id)}
                    </td>
                    <td className="px-4 py-3.5 text-white">
                      {order.customer?.name || order.customerName || "—"}
                    </td>
                    <td className="px-4 py-3.5 text-gray-400">
                      {formatDisplayDate(order.orderDate, "—")}
                    </td>
                    <td className="px-4 py-3.5 text-gray-300">
                      {order.paymentMethod || "—"}
                    </td>
                    <td className="px-4 py-3.5 text-gray-300">
                      {order.status || "Pending"}
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold text-white">
                      ₹{order.total || 0}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Reports;
