
import { useState } from "react";
import {
  Plus,
  Users,
  CheckCircle2,
  Clock,
  Utensils,
  Pencil,
  Trash2,
} from "lucide-react";

const initialTables = [
  { id: 1, name: "Table 01", seats: 2, status: "Available" },
  { id: 2, name: "Table 02", seats: 4, status: "Occupied" },
];

const statusStyles = {
  Available: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Reserved: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Occupied: "bg-red-500/10 text-red-400 border-red-500/20",
};

function Tables() {
  const [tables, setTables] = useState(initialTables);
  const [filter, setFilter] = useState("All");

  const filteredTables =
    filter === "All"
      ? tables
      : tables.filter((table) => table.status === filter);

  const stats = [
    {
      title: "Total Tables",
      value: tables.length,
      icon: Utensils,
      color: "text-[#29C7BD]",
    },
    {
      title: "Available",
      value: tables.filter((t) => t.status === "Available").length,
      icon: CheckCircle2,
      color: "text-emerald-400",
    },
    {
      title: "Reserved",
      value: tables.filter((t) => t.status === "Reserved").length,
      icon: Clock,
      color: "text-amber-400",
    },
    {
      title: "Occupied",
      value: tables.filter((t) => t.status === "Occupied").length,
      icon: Users,
      color: "text-red-400",
    },
  ];

  const handleDelete = (id) => {
    setTables((prev) => prev.filter((table) => table.id !== id));
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Table Management</h2>
          <p className="mt-1 text-sm text-gray-400">
            Manage restaurant tables and their availability.
          </p>
        </div>

        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#0B8787] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
        >
          <Plus size={18} />
          Add New Table
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="flex items-center justify-between rounded-2xl border border-white/5 bg-[#1B2528] p-5"
            >
              <div>
                <p className="text-sm text-gray-400">{stat.title}</p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  {stat.value}
                </h3>
              </div>
              <div className={`rounded-xl bg-[#0B8787]/15 p-3 ${stat.color}`}>
                <Icon size={23} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-white/5 bg-[#1B2528] p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-white">Restaurant Tables</h3>
            <p className="mt-1 text-sm text-gray-400">
              Overview of all restaurant tables
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", "Available", "Reserved", "Occupied"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                  filter === item
                    ? "bg-[#0B8787] text-white"
                    : "bg-[#101719] text-gray-400 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {filteredTables.map((table) => (
            <div
              key={table.id}
              className="rounded-xl border border-white/5 bg-[#101719] p-5 transition hover:border-[#0B8787]/50"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B8787]/15 text-[#29C7BD]">
                  <Utensils size={21} />
                </div>

                <span
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${statusStyles[table.status]}`}
                >
                  {table.status}
                </span>
              </div>

              <h4 className="mt-5 text-lg font-bold text-white">
                {table.name}
              </h4>

              <div className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                <Users size={16} />
                {table.seats} Seats
              </div>

              <div className="mt-5 flex items-center justify-end gap-2 border-t border-white/5 pt-4">
                <button
                  type="button"
                  aria-label={`Edit ${table.name}`}
                  className="rounded-lg bg-[#0B8787]/10 p-2 text-[#29C7BD] transition hover:bg-[#0B8787]/25"
                >
                  <Pencil size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(table.id)}
                  aria-label={`Delete ${table.name}`}
                  className="rounded-lg bg-red-500/10 p-2 text-red-400 transition hover:bg-red-500/20"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredTables.length === 0 && (
          <p className="py-10 text-center text-sm text-gray-400">
            No tables found for this status.
          </p>
        )}
      </div>
    </div>
  );
}

export default Tables;
