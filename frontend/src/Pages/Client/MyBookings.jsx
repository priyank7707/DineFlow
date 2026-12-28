
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  Users,
  MapPin,
  XCircle,
  ArrowRight,
} from "lucide-react";
import Navbar from "../../components/Client/Navbar";
import Footer from "../../components/Client/Footer";
import {
  STORAGE_KEYS,
  formatBookingId,
  readStorage,
  writeStorage,
} from "../../utils/restaurantData";

function MyBookings() {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(() =>
    readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {})
  );

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const loadBookings = () => {
      const loggedInCustomer = readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {});

      setCustomer(loggedInCustomer);

      if (!loggedInCustomer.email) {
        setBookings([]);
        return;
      }

      const allBookings = readStorage(STORAGE_KEYS.BOOKINGS, []);

      const customerBookings = allBookings.filter(
        (booking) =>
          booking.email?.trim().toLowerCase() ===
          loggedInCustomer.email.trim().toLowerCase()
      );

      setBookings(customerBookings);
    };

    loadBookings();

    window.addEventListener("focus", loadBookings);
    window.addEventListener("storage", loadBookings);
    window.addEventListener("bookingsUpdated", loadBookings);
    window.addEventListener("customerAuthUpdated", loadBookings);

    return () => {
      window.removeEventListener("focus", loadBookings);
      window.removeEventListener("storage", loadBookings);
      window.removeEventListener("bookingsUpdated", loadBookings);
      window.removeEventListener("customerAuthUpdated", loadBookings);
    };
  }, []);

  const handleCancel = (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    const loggedInCustomer = readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {});

    if (!loggedInCustomer.email) {
      navigate("/login");
      return;
    }

    const allBookings = readStorage(STORAGE_KEYS.BOOKINGS, []);

    const updatedBookings = allBookings.map((booking) => {
      const sameCustomer =
        booking.email?.trim().toLowerCase() ===
        loggedInCustomer.email.trim().toLowerCase();

      if (
        String(booking.id) === String(id) &&
        sameCustomer &&
        booking.status?.toLowerCase() === "pending"
      ) {
        return {
          ...booking,
          status: "Cancelled",
        };
      }

      return booking;
    });

    writeStorage(STORAGE_KEYS.BOOKINGS, updatedBookings, "bookingsUpdated");

    const customerBookings = updatedBookings.filter(
      (booking) =>
        booking.email?.trim().toLowerCase() ===
        loggedInCustomer.email.trim().toLowerCase()
    );

    setBookings(customerBookings);
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-400";

      case "confirm":
      case "confirmed":
        return "bg-blue-500/10 text-blue-400";

      case "completed":
        return "bg-green-500/10 text-green-400";

      case "cancelled":
        return "bg-red-500/10 text-red-400";

      default:
        return "bg-gray-500/10 text-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-[#101719] text-white">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              My Bookings
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              View and manage your table reservations.
            </p>
          </div>

          <Link
            to="/booking"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B8787] px-5 py-3 text-sm font-semibold transition hover:bg-[#29C7BD] hover:text-[#101719]"
          >
            Book a Table
            <ArrowRight size={17} />
          </Link>
        </div>

        {!customer.email ? (
          <div className="rounded-2xl border border-white/10 bg-[#1B2528] px-5 py-16 text-center">
            <CalendarDays
              size={48}
              className="mx-auto mb-4 text-[#29C7BD]"
            />

            <h2 className="text-xl font-semibold">
              Please Login First
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm text-gray-400">
              Login to your account to view your table bookings.
            </p>

            <Link
              to="/login"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B8787] px-6 py-3 text-sm font-semibold transition hover:bg-[#29C7BD] hover:text-[#101719]"
            >
              Login Now
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : bookings.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#1B2528] px-5 py-16 text-center">
            <CalendarDays
              size={48}
              className="mx-auto mb-4 text-[#29C7BD]"
            />

            <h2 className="text-xl font-semibold">
              No Bookings Found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm text-gray-400">
              You haven't made any table reservations yet. Book your
              table and enjoy a wonderful dining experience.
            </p>

            <Link
              to="/booking"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B8787] px-6 py-3 text-sm font-semibold transition hover:bg-[#29C7BD] hover:text-[#101719]"
            >
              Book Now
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {bookings.slice().reverse().map((booking) => {
              const status = booking.status || "Pending";

              return (
                <div
                  key={booking.id}
                  className="rounded-2xl border border-white/10 bg-[#1B2528] p-5 sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-medium text-gray-400">
                        BOOKING ID
                      </p>

                      <h2 className="mt-1 break-all text-lg font-bold text-[#29C7BD]">
                        {formatBookingId(booking.id)}
                      </h2>
                    </div>

                    <span
                      className={`w-fit rounded-full px-4 py-2 text-xs font-semibold ${getStatusStyle(status)}`}
                    >
                      {status}
                    </span>
                  </div>

                  <div className="my-5 border-t border-white/10" />

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex items-center gap-3">
                      <CalendarDays
                        size={21}
                        className="shrink-0 text-[#29C7BD]"
                      />

                      <div>
                        <p className="text-xs text-gray-400">
                          Booking Date
                        </p>

                        <p className="mt-1 text-sm font-medium">
                          {booking.date}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Clock
                        size={21}
                        className="shrink-0 text-[#29C7BD]"
                      />

                      <div>
                        <p className="text-xs text-gray-400">
                          Booking Time
                        </p>

                        <p className="mt-1 text-sm font-medium">
                          {booking.time}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Users
                        size={21}
                        className="shrink-0 text-[#29C7BD]"
                      />

                      <div>
                        <p className="text-xs text-gray-400">
                          Guests
                        </p>

                        <p className="mt-1 text-sm font-medium">
                          {booking.guests}{" "}
                          {Number(booking.guests) === 1 ? "Guest" : "Guests"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <MapPin
                        size={21}
                        className="shrink-0 text-[#29C7BD]"
                      />

                      <div>
                        <p className="text-xs text-gray-400">
                          Customer
                        </p>

                        <p className="mt-1 text-sm font-medium">
                          {booking.name}
                        </p>
                      </div>
                    </div>
                  </div>

                  {status.toLowerCase() === "pending" && (
                    <div className="mt-6 flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleCancel(booking.id)}
                        className="flex items-center gap-2 rounded-xl border border-red-500/30 px-4 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-500 hover:text-white"
                      >
                        <XCircle size={17} />
                        Cancel Booking
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default MyBookings;
