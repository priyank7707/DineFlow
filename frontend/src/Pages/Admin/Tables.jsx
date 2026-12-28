import { useEffect, useState } from "react";
import {
  Plus,
  Users,
  CheckCircle2,
  Clock,
  Utensils,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import {
  DEFAULT_TABLES,
  STORAGE_KEYS,
  generateId,
  readSeededStorage,
  writeStorage,
} from "../../utils/restaurantData";

const statusStyles = {
  Available: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Reserved: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Occupied: "bg-red-500/10 text-red-400 border-red-500/20",
};

const tableStatuses = ["Available", "Reserved", "Occupied"];

function Tables() {
  const [tables, setTables] = useState(() =>
    readSeededStorage(STORAGE_KEYS.TABLES, DEFAULT_TABLES)
  );
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    seats: "4",
    status: "Available",
  });
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const loadTables = () => {
      setTables(readSeededStorage(STORAGE_KEYS.TABLES, DEFAULT_TABLES));
    };

    window.addEventListener("storage", loadTables);
    window.addEventListener("tablesUpdated", loadTables);

    return () => {
      window.removeEventListener("storage", loadTables);
      window.removeEventListener("tablesUpdated", loadTables);
    };
  }, []);

  const saveTables = (updatedTables) => {
    writeStorage(STORAGE_KEYS.TABLES, updatedTables, "tablesUpdated");
    setTables(updatedTables);
  };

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

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ name: "", seats: "4", status: "Available" });
    setFormError("");
    setShowForm(true);
  };

  const openEditModal = (table) => {
    setEditingId(table.id);
    setFormData({
      name: table.name,
      seats: String(table.seats),
      status: table.status || "Available",
    });
    setFormError("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const seatsCount = Number(formData.seats);

    if (!trimmedName) {
      setFormError("Please enter a table name.");
      return;
    }

    if (!Number.isFinite(seatsCount) || seatsCount < 1 || seatsCount > 20) {
      setFormError("Seats must be between 1 and 20.");
      return;
    }

    const duplicate = tables.some(
      (t) =>
        t.name.trim().toLowerCase() === trimmedName.toLowerCase() &&
        t.id !== editingId
    );

    if (duplicate) {
      setFormError("A table with this name already exists.");
      return;
    }

    if (editingId !== null) {
      saveTables(
        tables.map((t) =>
          t.id === editingId
            ? {
                ...t,
                name: trimmedName,
                seats: seatsCount,
                status: formData.status,
              }
            : t
        )
      );
    } else {
      saveTables([
        ...tables,
        {
          id: generateId(),
          name: trimmedName,
          seats: seatsCount,
          status: formData.status,
        },
      ]);
    }

    closeForm();
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this table?")) return;
    saveTables(tables.filter((table) => table.id !== id));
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
          onClick={openAddModal}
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
            {["All", ...tableStatuses].map((item) => (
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
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${
                    statusStyles[table.status] || statusStyles.Available
                  }`}
                >
                  {table.status}
                </span>
              </div>

              <h4 className="mt-5 text-lg font-bold text-white">
                {table.name}
              </h4>

              <div className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                <Users size={16} />
                {table.seats} {Number(table.seats) === 1 ? "Seat" : "Seats"}
              </div>

              <div className="mt-5 flex items-center justify-end gap-2 border-t border-white/5 pt-4">
                <button
                  type="button"
                  onClick={() => openEditModal(table)}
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

      {showForm && (
        <div className="fixed inset-0 z-60 overflow-y-auto bg-black/70 p-4">
          <div className="mx-auto my-4 w-full max-w-md rounded-2xl border border-white/10 bg-[#1B2528] p-6 sm:my-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                {editingId !== null ? "Edit Table" : "Add New Table"}
              </h3>

              <button
                type="button"
                onClick={closeForm}
                className="text-gray-400 transition hover:text-white"
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="table-name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Table Name
                </label>
                <input
                  id="table-name"
                  autoFocus
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    setFormError("");
                  }}
                  placeholder="e.g. Table 05"
                  className="w-full rounded-xl border border-white/10 bg-[#101719] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-[#29C7BD]"
                />
              </div>

              <div>
                <label
                  htmlFor="table-seats"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Number of Seats
                </label>
                <input
                  id="table-seats"
                  type="number"
                  min="1"
                  max="20"
                  value={formData.seats}
                  onChange={(e) => {
                    setFormData({ ...formData, seats: e.target.value });
                    setFormError("");
                  }}
                  className="w-full rounded-xl border border-white/10 bg-[#101719] px-4 py-3 text-sm text-white outline-none focus:border-[#29C7BD]"
                />
              </div>

              <div>
                <label
                  htmlFor="table-status"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Status
                </label>
                <select
                  id="table-status"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#101719] px-4 py-3 text-sm text-white outline-none focus:border-[#29C7BD]"
                >
                  {tableStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              {formError && (
                <p className="text-xs text-red-400">{formError}</p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#0B8787] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#096f6f]"
                >
                  {editingId !== null ? "Save Changes" : "Add Table"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tables;
