
import { useState } from "react";
import {
  LayoutDashboard,
  UserRound,
  Package,
  CalendarCheck,
  Star,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { STORAGE_KEYS, readStorage } from "../../utils/restaurantData";

const menuItems = [
  {
    name: "Dashboard",
    path: "/customer-dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "My Profile",
    path: "/profile",
    icon: UserRound,
  },
  {
    name: "My Orders",
    path: "/my-orders",
    icon: Package,
  },
  {
    name: "My Bookings",
    path: "/my-bookings",
    icon: CalendarCheck,
  },
  {
    name: "My Reviews",
    path: "/review",
    icon: Star,
  },
];

function CustomerLayout({ children, title, description }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const customer = readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {});

  const handleLogout = () => {
    localStorage.removeItem("customerAuth");
    window.dispatchEvent(new Event("customerAuthUpdated"));
    setIsSidebarOpen(false);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#101719] text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-7 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[2px] text-[#29C7BD]">
              MY ACCOUNT
            </p>

            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              {title}
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              {description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            className="flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-[#1B2528] px-4 py-3 text-sm font-semibold text-white transition hover:border-[#29C7BD] md:hidden"
          >
            <Menu size={19} />
            Menu
          </button>
        </div>

        <div className="grid items-start gap-6 md:grid-cols-[250px_minmax(0,1fr)] lg:gap-8">
          <aside className="sticky top-24 hidden overflow-hidden rounded-2xl border border-white/10 bg-[#1B2528] md:block">
            <div className="border-b border-white/10 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B8787]/20 text-[#29C7BD]">
                  <UserRound size={22} />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {customer.name || "Customer"}
                  </p>

                  <p className="truncate text-xs text-gray-400">
                    {customer.email}
                  </p>
                </div>
              </div>
            </div>

            <nav className="space-y-1 p-3">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.path;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      active
                        ? "bg-[#0B8787]/15 text-[#29C7BD]"
                        : "text-gray-400 hover:bg-[#101719] hover:text-white"
                    }`}
                  >
                    <Icon size={19} />
                    <span>{item.name}</span>

                    {active && (
                      <ChevronRight size={17} className="ml-auto" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-white/10 p-3">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
              >
                <LogOut size={19} />
                Logout
              </button>
            </div>
          </aside>

          {isSidebarOpen && (
            <div className="fixed inset-0 z-60 md:hidden">
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setIsSidebarOpen(false)}
                className="absolute inset-0 bg-black/70"
              />

              <aside className="absolute left-0 top-0 flex h-full w-[min(300px,85vw)] flex-col border-r border-white/10 bg-[#1B2528] shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 p-5">
                  <span className="text-lg font-bold">
                    My Account
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsSidebarOpen(false)}
                    className="rounded-lg p-2 text-gray-400 transition hover:bg-[#101719] hover:text-white"
                  >
                    <X size={21} />
                  </button>
                </div>

                <div className="border-b border-white/10 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B8787]/20 text-[#29C7BD]">
                      <UserRound size={22} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {customer.name || "Customer"}
                      </p>
                      <p className="truncate text-xs text-gray-400">
                        {customer.email}
                      </p>
                    </div>
                  </div>
                </div>

                <nav className="flex-1 space-y-1 overflow-y-auto p-3">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const active = location.pathname === item.path;

                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsSidebarOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                          active
                            ? "bg-[#0B8787]/15 text-[#29C7BD]"
                            : "text-gray-400 hover:bg-[#101719] hover:text-white"
                        }`}
                      >
                        <Icon size={19} />
                        {item.name}
                        {active && (
                          <ChevronRight size={17} className="ml-auto" />
                        )}
                      </Link>
                    );
                  })}
                </nav>

                <div className="border-t border-white/10 p-3">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                  >
                    <LogOut size={19} />
                    Logout
                  </button>
                </div>
              </aside>
            </div>
          )}

          <section className="min-w-0 rounded-2xl border border-white/10 bg-[#1B2528] p-5 sm:p-6 lg:p-7">
            {children}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default CustomerLayout;
