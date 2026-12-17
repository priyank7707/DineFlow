
import { useEffect, useRef, useState } from "react";
import { Search, Bell, ChevronDown, LogOut, Menu, X } from "lucide-react";

function Header({
  title = "Dashboard",
  subtitle = "Welcome back! Here's what's happening today.",
  userName,
  userEmail,
  onMenuClick,
  onLogout,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    if (!isProfileOpen) return;

    const handleOutsideClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") setIsProfileOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isProfileOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-[#1B2528]/95 px-4 py-3.5 backdrop-blur-md sm:px-6 sm:py-4 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-3 sm:gap-x-4 md:flex-nowrap">
        {/* Menu Toggle (< lg) + Title & Subtitle */}
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-3.5">
          {onMenuClick && (
            <button
              type="button"
              onClick={onMenuClick}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#0B8787] text-white shadow-md shadow-[#0B8787]/25 transition hover:bg-[#29C7BD] hover:text-[#101719] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29C7BD] sm:h-10 sm:w-10 lg:hidden"
            >
              <Menu size={20} />
            </button>
          )}

          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-bold tracking-tight text-white sm:text-xl lg:text-2xl">
              {title}
            </h1>
            <p className="mt-0.5 truncate text-xs text-gray-400 sm:text-sm">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Notifications & Profile */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3 md:order-3 lg:gap-4">
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-[#101719] text-gray-300 transition hover:border-[#29C7BD]/40 hover:text-[#29C7BD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29C7BD] sm:h-10 sm:w-10"
          >
            <Bell size={18} className="sm:h-5 sm:w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#29C7BD] ring-2 ring-[#101719]" />
          </button>

          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => setIsProfileOpen((prev) => !prev)}
              aria-label="Admin profile menu"
              aria-expanded={isProfileOpen}
              className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-transparent p-1 transition hover:border-white/10 hover:bg-[#101719]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29C7BD] sm:pr-2.5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B8787] text-sm font-semibold text-white ring-2 ring-[#29C7BD]/25 sm:h-10 sm:w-10 sm:text-base">
                {(userName?.[0] || userEmail?.[0] || "A").toUpperCase()}
              </div>
              <div className="hidden max-w-[140px] text-left sm:block">
                <p className="truncate text-sm font-semibold leading-tight text-white">
                  {userName || "Admin"}
                </p>
                <p className="truncate text-xs text-gray-400">
                  {userEmail || "Administrator"}
                </p>
              </div>
              <ChevronDown
                size={16}
                className={`hidden text-gray-400 transition-transform sm:block ${
                  isProfileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-white/10 bg-[#1B2528] p-1.5 shadow-2xl shadow-black/50">
                <div className="border-b border-white/5 px-3 py-2">
                  <p className="truncate text-sm font-semibold text-white">
                    {userName || "Admin"}
                  </p>
                  <p className="truncate text-xs text-gray-400">
                    {userEmail || "Administrator"}
                  </p>
                </div>

                {onLogout && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsProfileOpen(false);
                      onLogout();
                    }}
                    className="mt-1 flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-gray-300 transition hover:bg-red-500/10 hover:text-red-400"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Search Input (full-width row 2 on mobile/small tablet, inline on md+) */}
        <div className="order-3 w-full md:order-2 md:w-52 lg:w-64 xl:w-72">
          <div className="group flex items-center gap-2 rounded-xl border border-white/10 bg-[#101719] px-3 py-2 transition focus-within:border-[#29C7BD]/60 focus-within:ring-2 focus-within:ring-[#29C7BD]/15 sm:py-2.5">
            <Search
              size={17}
              className="shrink-0 text-gray-400 transition-colors group-focus-within:text-[#29C7BD]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              aria-label="Search"
              className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="shrink-0 cursor-pointer rounded p-0.5 text-gray-400 transition hover:text-white"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
