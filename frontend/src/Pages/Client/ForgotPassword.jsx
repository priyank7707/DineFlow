import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  KeyRound,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";
import Navbar from "../../components/Client/Navbar";
import Footer from "../../components/Client/Footer";
import {
  STORAGE_KEYS,
  readStorage,
  writeStorage,
} from "../../utils/restaurantData";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleVerifyEmail = (e) => {
    e.preventDefault();

    const customers = readStorage(STORAGE_KEYS.CUSTOMERS, []);

    const customer = customers.find(
      (item) => item.email?.trim().toLowerCase() === email.trim().toLowerCase()
    );

    if (!customer) {
      setError("No account found with this email address.");
      return;
    }

    setError("");
    setStep(2);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();

    if (!newPassword.trim() || newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const customers = readStorage(STORAGE_KEYS.CUSTOMERS, []);

    const updatedCustomers = customers.map((customer) =>
      customer.email?.trim().toLowerCase() === email.trim().toLowerCase()
        ? { ...customer, password: newPassword }
        : customer
    );

    writeStorage(STORAGE_KEYS.CUSTOMERS, updatedCustomers);

    setError("");
    setSuccess("Your password has been reset successfully.");
    setStep(3);
  };

  return (
    <div className="min-h-screen bg-[#101719]">
      <Navbar />

      <section className="flex min-h-[75vh] items-center justify-center px-5 py-16">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#1B2528] p-7 shadow-xl sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0B8787]/15 text-[#29C7BD]">
            {step === 3 ? (
              <CheckCircle size={32} />
            ) : (
              <KeyRound size={32} />
            )}
          </div>

          <div className="mt-6 text-center">
            <h1 className="text-3xl font-bold text-white">
              {step === 1
                ? "Forgot Password?"
                : step === 2
                  ? "Reset Password"
                  : "Password Updated"}
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              {step === 1
                ? "Enter your registered email address."
                : step === 2
                  ? "Create a new password for your account."
                  : "Your password has been changed successfully."}
            </p>
          </div>

          {step === 1 && (
            <form onSubmit={handleVerifyEmail} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="forgot-email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Email Address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-4">
                  <Mail size={19} className="text-[#29C7BD]" />

                  <input
                    id="forgot-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your registered email"
                    className="min-w-0 flex-1 bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                    required
                  />
                </div>
              </div>

              {error && <p className="text-sm text-red-400">{error}</p>}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#0B8787] py-4 font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
              >
                Verify Email
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleResetPassword} className="mt-8 space-y-5">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#101719] px-4 py-3 text-xs text-gray-300">
                <span className="truncate">{email.trim().toLowerCase()}</span>
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setError("");
                  }}
                  className="shrink-0 font-semibold text-[#29C7BD] hover:text-white"
                >
                  Change Email
                </button>
              </div>

              <div>
                <label
                  htmlFor="forgot-new-password"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  New Password
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-4">
                  <Lock size={19} className="text-[#29C7BD]" />

                  <input
                    id="forgot-new-password"
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter new password"
                    className="min-w-0 flex-1 bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                    required
                    minLength={6}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="text-gray-400 hover:text-[#29C7BD]"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="forgot-confirm-password"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Confirm Password
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-4">
                  <Lock size={19} className="text-[#29C7BD]" />

                  <input
                    id="forgot-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="Confirm new password"
                    className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-gray-500"
                    required
                    minLength={6}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label={
                      showConfirmPassword ? "Hide confirm password" : "Show confirm password"
                    }
                    className="text-gray-400 hover:text-[#29C7BD]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {error && <p className="text-sm text-red-400">{error}</p>}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#0B8787] py-4 font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
              >
                Reset Password
              </button>
            </form>
          )}

          {step === 3 && (
            <div className="mt-8 space-y-5">
              <p className="text-center text-sm text-green-400">
                {success}
              </p>

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="w-full rounded-xl bg-[#0B8787] py-4 font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
              >
                Go to Login
              </button>
            </div>
          )}

          {step !== 3 && (
            <Link
              to="/login"
              className="mt-7 flex items-center justify-center gap-2 text-sm font-medium text-gray-400 transition hover:text-[#29C7BD]"
            >
              <ArrowLeft size={16} />
              Back to Login
            </Link>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ForgotPassword;