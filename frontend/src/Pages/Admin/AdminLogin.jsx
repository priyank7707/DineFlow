
import { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { authenticateAdmin } from "../../utils/adminAuth";

function AdminLogin({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [authError, setAuthError] = useState("");
  const [forgotMessage, setForgotMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");
    setAuthError("");

    const result = authenticateAdmin(email, password);

    if (!result.ok) {
      if (result.field === "email") {
        setEmailError(result.message);
      } else if (result.field === "password") {
        setPasswordError(result.message);
      } else {
        setAuthError(result.message);
      }
      return;
    }

    if (onLogin) {
      onLogin({ user: result.user, rememberMe });
    } else {
      alert("Login successful!");
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#101719] p-0 sm:p-6 lg:p-8">
      <div className="grid min-h-screen w-full overflow-hidden bg-[#1B2528] sm:min-h-[620px] sm:max-w-5xl sm:rounded-3xl sm:border sm:border-gray-700/80 sm:shadow-2xl lg:min-h-[680px] lg:grid-cols-2 xl:max-w-6xl">

        <div className="relative hidden min-h-[120px] items-center justify-center overflow-hidden bg-[#101719] px-4 py-5 lg:flex lg:min-h-[620px] lg:flex-col lg:px-6 lg:py-12">
          <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full border border-[#29C7BD]/10" />
          <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full border border-[#29C7BD]/10" />

          <div className="relative z-10 flex w-full flex-row items-center justify-center gap-4 text-left lg:flex-col lg:text-center">
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center lg:h-56 lg:w-56">
              <div className="absolute inset-0 rounded-full border border-[#29C7BD]/20" />
              <div className="absolute inset-4 rounded-full border border-[#29C7BD]/30" />

              <svg
                viewBox="0 0 200 200"
                className="h-16 w-16 lg:h-44 lg:w-44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="100" cy="100" r="65" stroke="#29C7BD" strokeWidth="2" />
                <circle cx="100" cy="100" r="53" stroke="#29C7BD" strokeWidth="1.5" opacity="0.45" />

                <path
                  d="M100 35C64 35 45 62 45 100C45 138 64 165 100 165"
                  stroke="#29C7BD"
                  strokeWidth="9"
                  strokeLinecap="round"
                />

                <path
                  d="M100 35C136 35 155 62 155 100C155 138 136 165 100 165"
                  stroke="#0F766E"
                  strokeWidth="9"
                  strokeLinecap="round"
                />

                <path
                  d="M77 65V135"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                <path
                  d="M68 65V84M77 65V84M86 65V84M68 84C68 94 86 94 86 84"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                <path
                  d="M123 65V135"
                  stroke="#29C7BD"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                <path
                  d="M123 65C110 65 110 91 123 91C136 91 136 65 123 65Z"
                  stroke="#29C7BD"
                  strokeWidth="3"
                />

                <circle cx="100" cy="100" r="5" fill="#29C7BD" />
              </svg>

              <div className="absolute -right-1 top-10 h-3 w-3 rounded-full bg-[#29C7BD] shadow-[0_0_15px_#29C7BD]" />
              <div className="absolute -bottom-1 left-10 h-2 w-2 rounded-full bg-[#0F766E]" />
            </div>

            <div className="flex flex-col items-start text-left lg:items-center lg:text-center">
              <h1 className="text-2xl font-bold tracking-[0.12em] text-white sm:text-3xl lg:mt-7 lg:text-5xl lg:tracking-[0.15em]">
                Dine<span className="text-[#29C7BD]">Flow</span>
              </h1>

              <div className="mt-2 h-1 w-10 rounded-full bg-[#29C7BD] lg:mt-5 lg:w-16" />

              <h2 className="mt-2 text-xs font-semibold text-white sm:text-sm lg:mt-6 lg:text-2xl">
                Manage Smarter. Serve Better.
              </h2>

              <p className="mt-3 hidden max-w-xs text-sm leading-6 text-gray-400 lg:block">
                Your restaurant operations, simplified.
              </p>
            </div>
          </div>

          <div className="absolute bottom-7 hidden items-center gap-2 text-xs tracking-wide text-gray-500 lg:flex">
            <ShieldCheck size={15} className="text-[#29C7BD]" />
            Restaurant Management System
          </div>
        </div>

        <div className="flex items-center justify-center border-t border-gray-700/80 bg-[#1B2528] px-5 py-8 sm:border-t-0 sm:px-10 sm:py-10 lg:px-12 lg:py-12 xl:px-16">
          <div className="w-full max-w-md">

            <div className="mb-6 sm:mb-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#29C7BD]">
              ADMIN PORTAL
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Admin Login
            </h1>

            <p className="mt-3 text-sm text-gray-400 sm:mt-4 sm:text-base">
              Welcome back! Access your admin panel.
            </p>
            </div>

            <form onSubmit={handleLogin} noValidate className="space-y-5">
              {authError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                >
                  {authError}
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Email Address
                </label>

                <div className="group relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#29C7BD]"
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
                    className={`w-full rounded-xl border bg-[#101719] py-3.5 pl-12 pr-4 text-sm text-white outline-none transition-all placeholder:text-gray-500 ${
                      emailError
                        ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                        : "border-gray-700 focus:border-[#29C7BD] focus:ring-2 focus:ring-[#29C7BD]/20"
                    }`}
                  />
                </div>

                {emailError && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {emailError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Password
                </label>

                <div className="group relative">
                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#29C7BD]"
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
                    className={`w-full rounded-xl border bg-[#101719] py-3.5 pl-12 pr-12 text-sm text-white outline-none transition-all placeholder:text-gray-500 ${
                      passwordError
                        ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                        : "border-gray-700 focus:border-[#29C7BD] focus:ring-2 focus:ring-[#29C7BD]/20"
                    }`}
                  />

                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-gray-400 transition-colors hover:text-[#29C7BD]"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {passwordError && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {passwordError}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-sm">
                <label className="flex cursor-pointer items-center gap-2 text-gray-400">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 cursor-pointer accent-[#29C7BD]"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  onClick={() =>
                    setForgotMessage(
                      "Please contact your system administrator to reset admin access."
                    )
                  }
                  className="font-medium text-[#29C7BD] transition-colors hover:text-white"
                >
                  Forgot Password?
                </button>
              </div>

              {forgotMessage && (
                <div className="rounded-xl border border-[#29C7BD]/25 bg-[#0B8787]/10 px-4 py-3 text-xs text-[#29C7BD]">
                  {forgotMessage}
                </div>
              )}

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B8787] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0B8787]/20 transition-all duration-300 hover:bg-[#29C7BD] hover:text-[#101719] active:scale-[0.99] sm:text-base"
              >
                <span>Login to Dashboard</span>
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>

            <div className="mt-8 border-t border-gray-700/60 pt-5 text-center">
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
