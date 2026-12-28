
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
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

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: name === "phone" ? value.replace(/\D/g, "") : value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();
    const phone = formData.phone.trim();
    const password = formData.password;

    if (!name || !email || !phone || !password.trim()) {
      setError("Please fill all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Phone number must be 10 digits.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    const customers = readStorage(STORAGE_KEYS.CUSTOMERS, []);

    const existingCustomer = customers.find(
      (customer) =>
        customer.email?.trim().toLowerCase() === email
    );

    if (existingCustomer) {
      setError("This email is already registered.");
      return;
    }

    const newCustomer = {
      id: generateId(),
      name,
      email,
      phone,
      address: "",
      password,
    };

    writeStorage(STORAGE_KEYS.CUSTOMERS, [...customers, newCustomer]);

    alert("Registration successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#101719]">
      <Navbar />

      <section className="flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#1B2528] p-7 shadow-xl sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0B8787]/15 text-[#29C7BD]">
            <UserRound size={32} />
          </div>

          <div className="mt-6 text-center">
            <h1 className="text-3xl font-bold text-white">
              Create Account
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Register to enjoy our food and dining services.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="register-name"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Full Name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-4">
                <UserRound size={19} className="text-[#29C7BD]" />

                <input
                  id="register-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="min-w-0 flex-1 bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="register-email"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-4">
                <Mail size={19} className="text-[#29C7BD]" />

                <input
                  id="register-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="register-phone"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Phone Number
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-4">
                <Phone size={19} className="text-[#29C7BD]" />

                <input
                  id="register-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  maxLength={10}
                  className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="register-password"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-4">
                <Lock size={19} className="text-[#29C7BD]" />

                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-gray-400 hover:text-[#29C7BD]"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-400">{error}</p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0B8787] py-4 font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
            >
              Create Account
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#29C7BD] hover:text-white"
            >
              Login
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Register;
