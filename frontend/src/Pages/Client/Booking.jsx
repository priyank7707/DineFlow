
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  Users,
  UserRound,
  Mail,
  Phone,
} from "lucide-react";
import Navbar from "../../components/Client/Navbar";
import Footer from "../../components/Client/Footer";
import {
  STORAGE_KEYS,
  generateId,
  readStorage,
  writeStorage,
} from "../../utils/restaurantData";

function Booking() {
  const navigate = useNavigate();
  const alertShown = useRef(false);

  const customer = readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {});
  const customers = readStorage(STORAGE_KEYS.CUSTOMERS, []);

  const account = customers.find((item) => {
    const sameEmail =
      item.email?.trim().toLowerCase() ===
      customer.email?.trim().toLowerCase();

    const sameId =
      customer.id &&
      String(item.id || item._id) === String(customer.id);

    return sameEmail || sameId;
  });

  const customerName = customer.name || account?.name || "";
  const customerEmail = customer.email || account?.email || "";
  const customerPhone = customer.phone || account?.phone || "";

  const [formData, setFormData] = useState({
    name: customerName,
    email: customerEmail,
    phone: customerPhone,
    date: "",
    time: "",
    guests: "2",
  });

  useEffect(() => {
    if (!customerEmail && !alertShown.current) {
      alertShown.current = true;
      alert("Please login to book a table.");
      navigate("/login", { replace: true });
    }
  }, [customerEmail, navigate]);

  const today = new Date();

  const minDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "phone" ? value.replace(/\D/g, "") : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!customerEmail) {
      navigate("/login", { replace: true });
      return;
    }

    if (!customerName) {
      alert("Please update your name in your profile before booking.");
      navigate("/profile");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone.trim())) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    if (formData.date < minDate) {
      alert("Please select today or a future date.");
      return;
    }

    if (formData.date === minDate && formData.time) {
      const nowTime = `${String(today.getHours()).padStart(2, "0")}:${String(
        today.getMinutes()
      ).padStart(2, "0")}`;

      if (formData.time < nowTime) {
        alert("Please select an upcoming time for today.");
        return;
      }
    }

    const bookings = readStorage(STORAGE_KEYS.BOOKINGS, []);

    const newBooking = {
      id: `BOOK-${generateId()}`,
      customerId:
        customer.id ||
        customer._id ||
        account?.id ||
        account?._id ||
        customerEmail,
      name: customerName,
      email: customerEmail.trim().toLowerCase(),
      phone: formData.phone.trim(),
      date: formData.date,
      time: formData.time,
      guests: formData.guests,
      status: "Pending",
      bookingDate: new Date().toISOString(),
    };

    writeStorage(
      STORAGE_KEYS.BOOKINGS,
      [...bookings, newBooking],
      "bookingsUpdated"
    );

    alert("Your table has been reserved successfully!");
    navigate("/my-bookings");
  };

  if (!customerEmail) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#101719]">
      <Navbar />

      <section className="px-4 py-10 sm:px-6 sm:py-14 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-7 text-center sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#29C7BD] sm:text-sm">
              Reserve Your Table
            </p>

            <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Book a Table
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-sm text-gray-400 sm:mt-4 sm:text-base">
              Make a reservation and enjoy a wonderful dining experience.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-[#1B2528] p-4 sm:rounded-3xl sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Full Name
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-3 sm:px-4">
                  <UserRound size={19} className="shrink-0 text-[#29C7BD]" />

                  <input
                    id="name"
                    name="name"
                    value={formData.name}
                    readOnly
                    required
                    placeholder="Your registered name"
                    className="w-full min-w-0 bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-gray-500 sm:py-4"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Email Address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-3 sm:px-4">
                  <Mail size={19} className="shrink-0 text-[#29C7BD]" />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    readOnly
                    required
                    placeholder="Your registered email"
                    className="w-full min-w-0 bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-gray-500 sm:py-4"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Phone Number
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-3 sm:px-4">
                  <Phone size={19} className="shrink-0 text-[#29C7BD]" />

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={10}
                    placeholder="Enter 10-digit phone number"
                    required
                    className="w-full min-w-0 bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-gray-500 sm:py-4"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="guests"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Number of Guests
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-3 sm:px-4">
                  <Users size={19} className="shrink-0 text-[#29C7BD]" />

                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full min-w-0 bg-transparent py-3.5 text-sm text-white outline-none sm:py-4"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
                      <option
                        key={number}
                        value={number}
                        className="bg-[#1B2528]"
                      >
                        {number} {number === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="date"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Booking Date
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-3 sm:px-4">
                  <CalendarDays size={19} className="shrink-0 text-[#29C7BD]" />

                  <input
                    id="date"
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={minDate}
                    required
                    className="w-full min-w-0 bg-transparent py-3.5 text-sm text-white outline-none sm:py-4"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="time"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Booking Time
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-3 sm:px-4">
                  <Clock size={19} className="shrink-0 text-[#29C7BD]" />

                  <input
                    id="time"
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full min-w-0 bg-transparent py-3.5 text-sm text-white outline-none sm:py-4"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-[#0B8787] py-3.5 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719] sm:mt-8 sm:py-4 sm:text-base"
            >
              Confirm Reservation
            </button>

            <p className="mt-5 text-center text-sm text-gray-400">
              Want to order food instead?{" "}
              <Link
                to="/menu"
                className="font-semibold text-[#29C7BD] hover:text-white"
              >
                Explore Menu
              </Link>
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Booking;
