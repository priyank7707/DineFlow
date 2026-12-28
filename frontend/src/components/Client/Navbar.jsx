
import { useEffect, useRef, useState } from "react";
import {
  ShoppingCart,
  UserRound,
  Menu,
  X,
  LayoutDashboard,
  LogOut,
  ChevronDown,
  User,
  Package,
  CalendarCheck,
  Star,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { STORAGE_KEYS, readStorage } from "../../utils/restaurantData";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "Book a Table", path: "/booking" },
];

const accountLinks = [
  {
    name: "Dashboard",
    path: "/customer-dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "My Profile",
    path: "/profile",
    icon: User,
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

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [customer, setCustomer] = useState(() => {
    const stored = readStorage(STORAGE_KEYS.CUSTOMER_AUTH, null);
    return stored?.email ? stored : null;
  });
  const [cartCount, setCartCount] = useState(() => {
    const cart = readStorage(STORAGE_KEYS.CART, []);
    return cart.reduce(
      (total, item) => total + Number(item.quantity || item.qty || 1),
      0
    );
  });

  const accountRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isLoggedIn = Boolean(customer?.email);

  useEffect(() => {
    const updateCustomer = () => {
      const loggedInCustomer = readStorage(STORAGE_KEYS.CUSTOMER_AUTH, null);
      setCustomer(loggedInCustomer?.email ? loggedInCustomer : null);
    };

    updateCustomer();

    window.addEventListener("storage", updateCustomer);
    window.addEventListener("customerAuthUpdated", updateCustomer);

    return () => {
      window.removeEventListener("storage", updateCustomer);
      window.removeEventListener("customerAuthUpdated", updateCustomer);
    };
  }, [location.pathname]);

  useEffect(() => {
    const updateCartCount = () => {
      const cart = readStorage(STORAGE_KEYS.CART, []);

      const totalItems = cart.reduce(
        (total, item) =>
          total + Number(item.quantity || item.qty || 1),
        0
      );

      setCartCount(totalItems);
    };

    updateCartCount();

    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("resize", handleResize);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isAccountOpen) return undefined;

    const handleOutsideClick = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setIsAccountOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") setIsAccountOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isAccountOpen]);

  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsAccountOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.CUSTOMER_AUTH);
    setCustomer(null);
    closeMenus();
    window.dispatchEvent(new Event("customerAuthUpdated"));
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#101719]/95 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link to="/" onClick={closeMenus} className="flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#29C7BD] to-[#087575] shadow-lg shadow-[#0B8787]/20">
            <div className="absolute inset-[5px] rounded-full border border-white/40" />
            <div className="absolute inset-[9px] rounded-full border border-white/20" />
            <span className="relative text-2xl font-black text-white">D</span>
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-white shadow-sm" />
          </div>

          <div>
            <span className="block text-xl font-extrabold tracking-wide text-white sm:text-2xl">
              Dine<span className="text-[#29C7BD]">Flow</span>
            </span>
            <p className="text-[10px] font-medium tracking-[2px] text-gray-400 sm:text-xs">
              RESTAURANT & DINING
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`relative py-2 text-sm font-medium transition hover:text-[#29C7BD] ${
                isActive(link.path)
                  ? "text-[#29C7BD]"
                  : "text-gray-300"
              }`}
            >
              {link.name}
              {isActive(link.path) && (
                <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#29C7BD]" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className={`relative rounded-xl border p-2.5 transition hover:border-[#29C7BD] hover:text-[#29C7BD] ${
              isActive("/cart")
                ? "border-[#29C7BD] text-[#29C7BD]"
                : "border-white/10 text-gray-300"
            }`}
          >
            <ShoppingCart size={20} />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#29C7BD] px-1 text-[10px] font-bold text-[#101719]">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {isLoggedIn ? (
            <div ref={accountRef} className="relative">
              <button
                type="button"
                onClick={() => setIsAccountOpen(!isAccountOpen)}
                aria-expanded={isAccountOpen}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 transition ${
                  isAccountOpen
                    ? "border-[#29C7BD] bg-[#1B2528] text-[#29C7BD]"
                    : "border-white/10 text-gray-200 hover:border-[#29C7BD] hover:text-[#29C7BD]"
                }`}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B8787]/20 text-[#29C7BD]">
                  <UserRound size={18} />
                </div>

                <div className="text-left">
                  <p className="max-w-28 truncate text-xs font-semibold text-white">
                    {customer.name || "My Account"}
                  </p>
                  <p className="text-[10px] text-gray-400">
                    Account
                  </p>
                </div>

                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    isAccountOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isAccountOpen && (
                <div className="absolute right-0 top-full mt-3 w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#1B2528] shadow-2xl shadow-black/30">
                  <div className="border-b border-white/10 px-4 py-4">
                    <p className="truncate text-sm font-semibold text-white">
                      {customer.name || "Welcome"}
                    </p>
                    <p className="mt-1 truncate text-xs text-gray-400">
                      {customer.email}
                    </p>
                  </div>

                  <div className="p-2">
                    {accountLinks.map((link) => {
                      const Icon = link.icon;

                      return (
                        <Link
                          key={link.path}
                          to={link.path}
                          onClick={closeMenus}
                          className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                            isActive(link.path)
                              ? "bg-[#0B8787]/15 text-[#29C7BD]"
                              : "text-gray-300 hover:bg-[#101719] hover:text-[#29C7BD]"
                          }`}
                        >
                          <Icon size={18} />
                          {link.name}
                        </Link>
                      );
                    })}
                  </div>

                  <div className="border-t border-white/10 p-2">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 rounded-xl bg-[#0B8787] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
            >
              <UserRound size={17} />
              Login
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          className="rounded-xl p-2 text-white transition hover:bg-[#1B2528] md:hidden"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-white/5 bg-[#101719] px-4 py-5 shadow-xl md:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={closeMenus}
                className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive(link.path)
                    ? "bg-[#0B8787]/15 text-[#29C7BD]"
                    : "text-gray-300 hover:bg-[#1B2528] hover:text-[#29C7BD]"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/cart"
              onClick={closeMenus}
              className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive("/cart")
                  ? "bg-[#0B8787]/15 text-[#29C7BD]"
                  : "text-gray-300 hover:bg-[#1B2528] hover:text-[#29C7BD]"
              }`}
            >
              <span className="flex items-center gap-3">
                <ShoppingCart size={18} />
                Cart
              </span>

              {cartCount > 0 && (
                <span className="rounded-full bg-[#29C7BD] px-2 py-0.5 text-xs font-bold text-[#101719]">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            <div className="my-2 border-t border-white/10" />

            {isLoggedIn ? (
              <>
                <div className="flex items-center gap-3 rounded-xl bg-[#1B2528] p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B8787]/20 text-[#29C7BD]">
                    <UserRound size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {customer.name || "My Account"}
                    </p>
                    <p className="truncate text-xs text-gray-400">
                      {customer.email}
                    </p>
                  </div>
                </div>

                <p className="px-4 pt-3 text-[11px] font-semibold uppercase tracking-widest text-gray-500">
                  My Account
                </p>

                {accountLinks.map((link) => {
                  const Icon = link.icon;

                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={closeMenus}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                        isActive(link.path)
                          ? "bg-[#0B8787]/15 text-[#29C7BD]"
                          : "text-gray-300 hover:bg-[#1B2528] hover:text-[#29C7BD]"
                      }`}
                    >
                      <Icon size={18} />
                      {link.name}
                    </Link>
                  );
                })}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={closeMenus}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#0B8787] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
              >
                <UserRound size={18} />
                Login to Your Account
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
