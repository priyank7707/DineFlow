
import { ArrowUpRight, CalendarDays } from "lucide-react";

const bookings = [
  {
    id: "#BK001",
    customer: "Rahul Patel",
    date: "11 Dec 2026",
    time: "07:30 PM",
    guests: 4,
    status: "Confirmed",
  },
  {
    id: "#BK002",
    customer: "Priya Shah",
    date: "11 Dec 2026",
    time: "08:00 PM",
    guests: 2,
    status: "Pending",
  },
  {
    id: "#BK003",
    customer: "Amit Mehta",
    date: "12 Dec 2026",
    time: "07:00 PM",
    guests: 5,
    status: "Confirmed",
  },
  {
    id: "#BK004",
    customer: "Neha Joshi",
    date: "12 Dec 2026",
    time: "08:30 PM",
    guests: 3,
    status: "Cancelled",
  },
  {
    id: "#BK005",
    customer: "Karan Desai",
    date: "13 Dec 2026",
    time: "09:00 PM",
    guests: 6,
    status: "Pending",
  },
];

const statusStyles = {
  Confirmed: "bg-emerald-500/10 text-emerald-400",
  Pending: "bg-amber-500/10 text-amber-400",
  Cancelled: "bg-red-500/10 text-red-400",
};

function RecentBookings() {
  return (
    <section className="overflow-hidden rounded-2xl border border-white/5 bg-[#1B2528]">
      <div className="flex flex-col gap-3 border-b border-white/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-white">
            Recent Bookings
          </h2>
          <p className="mt-1 text-sm text-gray-400">
            Latest restaurant reservations
          </p>
        </div>

        <button className="flex items-center gap-2 self-start rounded-lg bg-[#0B8787]/15 px-4 py-2 text-sm font-medium text-[#29C7BD] transition hover:bg-[#0B8787]/30">
          View All
          <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead>
            <tr className="bg-[#101719]/60 text-xs uppercase tracking-wider text-gray-400">
              <th className="px-6 py-4 font-medium">Booking ID</th>
              <th className="px-6 py-4 font-medium">Customer</th>
              <th className="px-6 py-4 font-medium">Date & Time</th>
              <th className="px-6 py-4 font-medium">Guests</th>
              <th className="px-6 py-4 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="border-t border-white/5 transition hover:bg-[#253336]/50"
              >
                <td className="px-6 py-4 text-sm font-medium text-[#29C7BD]">
                  {booking.id}
                </td>

                <td className="px-6 py-4 text-sm font-medium text-white">
                  {booking.customer}
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={16} className="text-gray-500" />
                    <div>
                      <p className="text-sm text-white">{booking.date}</p>
                      <p className="mt-1 text-xs text-gray-400">
                        {booking.time}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4 text-sm text-gray-300">
                  {booking.guests} Guests
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyles[booking.status]}`}
                  >
                    {booking.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-white/5 px-6 py-4">
        <p className="text-xs text-gray-500">
          Showing {bookings.length} recent bookings
        </p>
      </div>
    </section>
  );
}

export default RecentBookings;
