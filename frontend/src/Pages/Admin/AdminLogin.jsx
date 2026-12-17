
import { useState } from "react";
import {
  ChefHat,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  Utensils,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { authenticateAdmin } from "../../utils/adminAuth";

const HERO_IMAGE_URL =
  "https://images.openai.com/static-rsc-4/t8m_6CSjN0UZ-eOJRJT0FjF3kiqaLD0yJH2uNErwSnmUEjj8aJ-u9XwHiQeFw-ePRj6YHLoic-ewc9A7LfN0tLWWeE25gIPxDzBWsmG98qUVulOH1wwxcpIjUrvaLP4UZxTQR6YvlSy_14xvXpspxXLLjTc1EA6OcMAPtpxm0LQoybKSbKaCNvUpGWs1VAuJ?purpose=fullsize";

function AdminLogin({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [authError, setAuthError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");
    setAuthError("");

    const result = authenticateAdmin(email, password);

    if (!result.ok) {
      if (result.field === "email") setEmailError(result.message);
      else if (result.field === "password") setPasswordError(result.message);
      else setAuthError(result.message);
      return;
    }

    if (onLogin) {
      onLogin({ user: result.user, rememberMe });
    } else {
      alert("Login successful!");
    }
  };

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col overflow-x-hidden bg-[#101719] sm:px-6 sm:py-8 lg:items-center lg:justify-center lg:px-8">
      {/* Full-screen background image on mobile & tablet */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-cover bg-center lg:hidden"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(16,23,25,0.5) 0%, rgba(16,23,25,0.28) 35%, rgba(16,23,25,0.78) 100%), url("${HERO_IMAGE_URL}")`,
        }}
      />

      {/* Subtle ambient background glows on desktop using existing palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 hidden h-96 w-96 rounded-full bg-[#29C7BD]/10 blur-3xl lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 hidden h-96 w-96 rounded-full bg-[#0B8787]/15 blur-3xl lg:block"
      />

      <div className="relative z-10 flex w-full flex-1 flex-col justify-between sm:mx-auto sm:my-auto sm:max-w-xl sm:flex-none sm:overflow-hidden sm:rounded-3xl sm:border sm:border-gray-700/80 sm:shadow-2xl sm:shadow-black/50 lg:grid lg:min-h-[620px] lg:max-w-5xl lg:grid-cols-2 lg:border-gray-700/90 lg:bg-[#1B2528] xl:min-h-[680px] xl:max-w-6xl">
        {/* Top / Left Hero & Brand Panel */}
        <div className="relative flex min-h-[175px] flex-1 flex-col justify-between gap-4 p-5 sm:min-h-[260px] sm:flex-none sm:gap-6 sm:p-8 lg:min-h-full lg:bg-[#101719] lg:p-10 xl:p-12">
          {/* Desktop split-panel background image */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-cover bg-center lg:block"
            style={{
              backgroundImage: `linear-gradient(180deg, rgba(16,23,25,0.55) 0%, rgba(16,23,25,0.45) 45%, rgba(16,23,25,0.92) 100%), url("${HERO_IMAGE_URL}")`,
            }}
          />

          {/* Top Brand Header */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#29C7BD] shadow-lg shadow-[#29C7BD]/25 sm:h-12 sm:w-12">
                <ChefHat size={22} className="text-[#101719] sm:h-6 sm:w-6" />
              </div>

              <div>
                <h2 className="text-base font-bold tracking-tight text-white drop-shadow-sm sm:text-xl">
                  Restaurant
                </h2>
                <p className="text-xs text-gray-300 drop-shadow-sm sm:text-sm">
                  Management System
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#29C7BD]/30 bg-[#101719]/75 px-3 py-1 text-xs font-medium text-[#29C7BD] backdrop-blur-sm lg:hidden">
              <ShieldCheck size={14} />
              Admin
            </span>
          </div>

          {/* Bottom Hero Copy */}
          <div className="relative z-10 max-w-md">
            <h1 className="text-2xl font-bold leading-tight tracking-tight text-white drop-shadow-sm min-[380px]:text-3xl sm:text-4xl lg:text-5xl">
              Book. Order.
              <span className="block text-[#29C7BD]">Enjoy.</span>
            </h1>

            <p className="mt-2 max-w-sm text-xs leading-relaxed text-gray-300 drop-shadow-sm sm:mt-4 sm:text-sm sm:leading-7 lg:text-base">
              Manage your restaurant operations with a smarter and simpler
              experience.
            </p>

            {/* Subtle feature highlights on tablet/desktop */}
            <div className="mt-5 hidden flex-wrap gap-2 sm:flex lg:mt-6">
              {["Table Reservations", "Live Orders", "Menu Control"].map(
                (feature) => (
                  <span
                    key={feature}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gray-700/80 bg-[#101719]/75 px-3 py-1.5 text-xs text-gray-300 backdrop-blur-sm"
                  >
                    <Sparkles size={12} className="text-[#29C7BD]" />
                    {feature}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom / Right Login Form Panel */}
        <div className="flex items-center justify-center rounded-t-3xl border-t border-gray-700/80 bg-[#1B2528]/90 px-5 pb-5 pt-5 shadow-[0_-10px_35px_rgba(16,23,25,0.65)] backdrop-blur-md sm:rounded-none sm:border-t sm:bg-[#1B2528]/92 sm:p-8 sm:shadow-none md:p-10 lg:border-t-0 lg:bg-[#1B2528] lg:p-12 lg:backdrop-blur-none xl:p-14">
          <div className="w-full max-w-md">
            <div className="mb-5 hidden w-fit items-center gap-2 rounded-full border border-[#29C7BD]/20 bg-[#29C7BD]/10 px-4 py-1.5 text-xs font-medium text-[#29C7BD] sm:text-sm lg:inline-flex">
              <ShieldCheck size={16} />
              Admin Panel
            </div>

            <div className="mb-4 sm:mb-7">
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-2xl border border-[#29C7BD]/20 bg-[#29C7BD]/10 sm:mb-4 sm:h-14 sm:w-14">
                <Utensils size={20} className="text-[#29C7BD] sm:h-6 sm:w-6" />
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Admin Login
              </h1>

              <p className="mt-1.5 text-sm text-gray-400 sm:mt-2 sm:text-base">
                Welcome back! Access your admin panel.
              </p>
            </div>

            <form onSubmit={handleLogin} noValidate className="space-y-4 sm:space-y-5">
              {authError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-400 sm:text-sm"
                >
                  {authError}
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-1.5 block text-xs font-medium text-gray-300 sm:mb-2 sm:text-sm"
                >
                  Email Address
                </label>

                <div className="group relative">
                  <Mail
                    size={18}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#29C7BD] sm:left-4"
                  />

                  <input
                    id="admin-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError("");
                      if (authError) setAuthError("");
                    }}
                    placeholder="Enter your email"
                    className={`w-full rounded-xl border bg-[#101719] py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 outline-none transition-all sm:py-3.5 sm:pl-12 sm:text-base ${emailError
                        ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                        : "border-gray-700 focus:border-[#29C7BD] focus:ring-2 focus:ring-[#29C7BD]/20"
                      }`}
                  />
                </div>

                {emailError && (
                  <p className="mt-1.5 text-xs text-red-400 sm:text-sm">
                    {emailError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-xs font-medium text-gray-300 sm:mb-2 sm:text-sm"
                >
                  Password
                </label>

                <div className="group relative">
                  <Lock
                    size={18}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#29C7BD] sm:left-4"
                  />

                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (passwordError) setPasswordError("");
                      if (authError) setAuthError("");
                    }}
                    placeholder="Enter your password"
                    className={`w-full rounded-xl border bg-[#101719] py-3 pl-11 pr-11 text-sm text-white placeholder-gray-500 outline-none transition-all sm:py-3.5 sm:pl-12 sm:pr-12 sm:text-base ${passwordError
                        ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                        : "border-gray-700 focus:border-[#29C7BD] focus:ring-2 focus:ring-[#29C7BD]/20"
                      }`}
                  />

                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-1 text-gray-400 transition-colors hover:text-[#29C7BD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29C7BD] sm:right-3.5"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {passwordError && (
                  <p className="mt-1.5 text-xs text-red-400 sm:text-sm">
                    {passwordError}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs sm:text-sm">
                <label className="flex cursor-pointer select-none items-center gap-2 text-gray-400 transition-colors hover:text-gray-300">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 cursor-pointer rounded border-gray-700 accent-[#29C7BD]"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  className="cursor-pointer font-medium text-[#29C7BD] transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0B8787] py-3 text-sm font-semibold text-white shadow-lg shadow-[#0B8787]/25 transition-all duration-300 hover:bg-[#29C7BD] hover:text-[#101719] hover:shadow-[#29C7BD]/30 active:scale-[0.99] sm:py-3.5 sm:text-base"
              >
                <span>Login to Dashboard</span>
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>

            <div className="mt-4 border-t border-gray-700/60 pt-3.5 text-center sm:mt-8 sm:pt-5">
              <p className="text-xs text-gray-400">
                Authorized restaurant administrators only
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
