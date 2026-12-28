
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, UserRound } from "lucide-react";
import Navbar from "../../components/Client/Navbar";
import Footer from "../../components/Client/Footer";
import {
  STORAGE_KEYS,
  readStorage,
  writeStorage,
} from "../../utils/restaurantData";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const customers = readStorage(STORAGE_KEYS.CUSTOMERS, []);

    const normalizedEmail = email.trim().toLowerCase();

    const customer = customers.find(
      (item) =>
        item.email?.trim().toLowerCase() === normalizedEmail &&
        item.password === password
    );

    if (!customer) {
      setError("Invalid email or password.");
      return;
    }

    const customerAuth = {
      id: customer.id,
      name: customer.name || "",
      email: customer.email,
      phone: customer.phone || "",
      address: customer.address || "",
    };

    writeStorage(
      STORAGE_KEYS.CUSTOMER_AUTH,
      customerAuth,
      "customerAuthUpdated"
    );

    navigate("/customer-dashboard");
  };

  return (
    <div className="min-h-screen bg-[#101719]">
      <Navbar />

      <section className="flex min-h-[75vh] items-center justify-center px-5 py-16">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#1B2528] p-7 shadow-xl sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0B8787]/15 text-[#29C7BD]">
            <UserRound size={32} />
          </div>

          <div className="mt-6 text-center">
            <h1 className="text-3xl font-bold text-white">
              Welcome Back
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Login to continue your dining experience.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="login-email"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Email Address
              </label>

              <div className="auth-input-group flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-4">
                <Mail size={19} className="text-[#29C7BD]" />

                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                  required
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="login-password"
                  className="text-sm font-medium text-gray-300"
                >
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-[#29C7BD] transition hover:text-white"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="auth-input-group flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-4">
                <Lock size={19} className="text-[#29C7BD]" />

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your password"
                  className="min-w-0 flex-1 bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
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
              Login
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-gray-400">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#29C7BD] hover:text-white"
            >
              Register
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Login;
