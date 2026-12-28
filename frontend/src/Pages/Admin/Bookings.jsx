
import { useState, useEffect } from "react";
import {
  CalendarCheck,
  Clock,
  CheckCircle2,
  XCircle,
  Users,
} from "lucide-react";

const statusStyles = {
  Confirmed: "bg-emerald-500/10 text-emerald-400",
  Pending: "bg-amber-500/10 text-amber-400",
  Cancelled: "bg-red-500/10 text-red-400",
  Completed: "bg-blue-500/10 text-blue-400",
};

function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const loadBookings = () => {
      const savedBookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
      );

      setBookings(savedBookings);
    };

    loadBookings();

    window.addEventListener("focus", loadBookings);
    window.addEventListener("storage", loadBookings);
    window.addEventListener("bookingsUpdated", loadBookings);

    return () => {
      window.removeEventListener("focus", loadBookings);
      window.removeEventListener("storage", loadBookings);
      window.removeEventListener("bookingsUpdated", loadBookings);
    };
  }, []);

  const updateStatus = (id, status) => {
    if (status === "Cancelled") {
      const confirmCancel = window.confirm(
        "Are you sure you want to cancel this booking?"
      );

      if (!confirmCancel) return;
    }

    const allBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );

    const updatedBookings = allBookings.map((booking) =>
      String(booking.id) === String(id)
        ? { ...booking, status }
        : booking
    );

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );

    setBookings(updatedBookings);

    window.dispatchEvent(new Event("bookingsUpdated"));
  };

  const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "Confirmed"
  ).length;

  const pendingBookings = bookings.filter(
    (booking) => !booking.status || booking.status === "Pending"
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "Cancelled"
  ).length;

  const stats = [
    {
      title: "Total Bookings",
      value: totalBookings,
      icon: CalendarCheck,
    },
    {
      title: "Confirmed",
      value: confirmedBookings,
      icon: CheckCircle2,
    },
    {
      title: "Pending",
      value: pendingBookings,
      icon: Clock,
    },
    {
      title: "Cancelled",
      value: cancelledBookings,
      icon: XCircle,
    },
  ];

  return (
    <div className="space-y-7">
      <div>
        <h2 className="text-xl font-bold text-white">
          Booking Management
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Manage and monitor restaurant reservations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center justify-between rounded-2xl border border-white/5 bg-[#1B2528] p-5"
            >
              <div>
                <p className="text-sm text-gray-400">
                  {item.title}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-white">
                  {String(item.value).padStart(2, "0")}
                </h3>
              </div>

              <div className="rounded-xl bg-[#0B8787]/15 p-3 text-[#29C7BD]">
                <Icon size={23} />
              </div>
            </div>
          );
        })}
      </div>

      <section className="overflow-hidden rounded-2xl border border-white/5 bg-[#1B2528]">
        <div className="border-b border-white/5 p-5 sm:px-6">
          <h3 className="text-lg font-bold text-white">
            Recent Bookings
          </h3>

          <p className="mt-1 text-sm text-gray-400">
            Latest customer reservations
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead>
              <tr className="bg-[#101719]/60 text-xs uppercase tracking-wider text-gray-400">
                <th className="px-6 py-4 font-medium">Booking ID</th>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Date & Time</th>
                <th className="px-6 py-4 font-medium">Guests</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-12 text-center text-sm text-gray-400"
                  >
                    No bookings found.
                  </td>
                </tr>
              ) : (
                bookings.slice().reverse().map((booking) => {
                  const status = booking.status || "Pending";

                  return (
                    <tr
                      key={booking.id}
                      className="border-t border-white/5 transition hover:bg-[#253336]/50"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-[#29C7BD]">
                        {String(booking.id).startsWith("#")
                          ? booking.id
                          : `#BK${booking.id}`}
                      </td>

                      <td className="px-6 py-4 text-sm font-medium text-white">
                        {booking.name ||
                          booking.customer?.name ||
                          "—"}
                      </td>

                      <td className="px-6 py-4">
                        <p className="text-sm text-white">
                          {booking.date || "—"}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {booking.time || "—"}
                        </p>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-300">
                        <span className="flex items-center gap-2">
                          <Users size={16} />
                          {booking.guests || 0} Guests
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                            statusStyles[status] ||
                            "bg-gray-500/10 text-gray-400"
                          }`}
                        >
                          {status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {status === "Pending" && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  updateStatus(booking.id, "Confirmed")
                                }
                                className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500 hover:text-white"
                              >
                                Confirm
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  updateStatus(booking.id, "Cancelled")
                                }
                                className="rounded-lg bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 transition hover:bg-red-500 hover:text-white"
                              >
                                Cancel
                              </button>
                            </>
                          )}

                          {status === "Confirmed" && (
                            <button
                              type="button"
                              onClick={() =>
                                updateStatus(booking.id, "Completed")
                              }
                              className="rounded-lg bg-blue-500/10 px-3 py-2 text-xs font-semibold text-blue-400 transition hover:bg-blue-500 hover:text-white"
                            >
                              Complete
                            </button>
                          )}

                          {(status === "Cancelled" ||
                            status === "Completed") && (
                            <span className="text-xs text-gray-500">
                              No actions
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-white/5 px-6 py-4">
          <p className="text-xs text-gray-500">
            Showing {bookings.length} bookings
          </p>
        </div>
      </section>
    </div>
  );
}

export default Bookings;
