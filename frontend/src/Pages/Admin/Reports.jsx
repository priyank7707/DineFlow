
import { useState } from "react";
import {
  IndianRupee,
  ShoppingBag,
  TrendingUp,
  CalendarDays,
  ChartColumn,
} from "lucide-react";

function Reports() {
  const [activeTab, setActiveTab] = useState("Daily");

  const reportCards = [
    {
      title: "Total Revenue",
      value: "--",
      icon: IndianRupee,
    },
    {
      title: "Total Orders",
      value: "--",
      icon: ShoppingBag,
    },
    {
      title: "Average Order Value",
      value: "--",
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
          {["Daily", "Monthly"].map((tab) => (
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
          className="rounded-lg border border-white/10 bg-[#101719] px-3 py-2 text-sm text-gray-300 outline-none focus:border-[#29C7BD]"
        />
      </div>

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
              {activeTab === "Daily" ? "Daily Sales Report" : "Monthly Sales Report"}
            </h3>
            <p className="text-sm text-gray-400">
              {activeTab === "Daily"
                ? "View your daily sales performance."
                : "View your monthly sales performance."}
            </p>
          </div>
        </div>

        <div className="mt-6 flex min-h-64 flex-col items-center justify-center rounded-lg border border-dashed border-white/10">
          <CalendarDays size={36} className="text-gray-500" />

          <p className="mt-3 font-medium text-gray-300">
            No {activeTab} Sales Data Available
          </p>

          <p className="mt-1 text-center text-sm text-gray-500">
            Sales reports will appear here once data is available.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Reports;
