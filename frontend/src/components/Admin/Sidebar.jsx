import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Table2,
  CalendarCheck,
  Utensils,
  Tags,
  ShoppingBag,
  CreditCard,
  Users,
  MessageSquare,
  ChartColumn,
  Settings,
  Menu,
  X,
  LogOut,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Tables", icon: Table2 },
  { name: "Bookings", icon: CalendarCheck },
  { name: "Menu", icon: Utensils },
  { name: "Categories", icon: Tags },
  { name: "Orders", icon: ShoppingBag },
  { name: "Payments", icon: CreditCard },
  { name: "Customers", icon: Users },
  { name: "Reviews", icon: MessageSquare },
  { name: "Reports", icon: ChartColumn },
  { name: "Settings", icon: Settings },
];

function Sidebar({
  isOpen: controlledIsOpen,
  onClose,
  userName,
  userEmail,
  onLogout,
  activeItem = "Dashboard",
  onNavigate,
}) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);

  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  useEffect(() => {
    if (!isOpen) return undefined;

    const bodyOverflow = document.body.style.overflow;
    const documentOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = documentOverflow;
    };
  }, [isOpen]);

  const closeSidebar = () => {
    if (onClose) onClose();
    if (!isControlled) setInternalIsOpen(false);
  };

  const handleNavigation = (pageName) => {
    if (onNavigate) onNavigate(pageName);
    closeSidebar();
  };

  return (
    <>
      {!isControlled && (
        <button
          type="button"
          onClick={() => setInternalIsOpen(true)}
          aria-label="Open navigation menu"
          className="fixed left-4 top-4 z-40 rounded-lg bg-[#0B8787] p-2 text-white lg:hidden"
        >
          <Menu size={22} />
        </button>
      )}

      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-72 flex-col overflow-hidden border-r border-white/5 bg-[#1B2528] transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/5 px-6">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#29C7BD] to-[#087575] shadow-lg shadow-[#0B8787]/30">
              <div className="absolute inset-[3px] rounded-[13px] border border-white/25" />
              <div className="absolute inset-[7px] rounded-[10px] border border-white/15" />
              <span className="relative text-2xl font-black leading-none text-white">
                D
              </span>
              <span className="absolute bottom-[9px] right-[9px] h-1.5 w-1.5 rounded-full bg-white" />
            </div>

            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-white">
                Dine<span className="text-[#29C7BD]">Flow</span>
              </h2>
              <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[2px] text-gray-400">
                Restaurant & Dining
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close navigation menu"
            className="text-gray-400 hover:text-white lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-5 [scrollbar-width:thin] [scrollbar-color:rgba(41,199,189,0.18)_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#29C7BD]/20 hover:[&::-webkit-scrollbar-thumb]:bg-[#29C7BD]/40">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.name;

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleNavigation(item.name)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#0B8787] text-white shadow-lg shadow-[#0B8787]/20"
                      : "text-gray-400 hover:bg-[#253336] hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="shrink-0 border-t border-white/5 p-4">
          <button
            type="button"
            onClick={() => {
              closeSidebar();
              if (onLogout) onLogout();
            }}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>

          <div className="mt-3 flex items-center gap-3 rounded-xl bg-[#253336] p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B8787] font-semibold text-white">
              {(userName?.[0] || userEmail?.[0] || "A").toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {userName || "Admin"}
              </p>
              <p className="truncate text-xs text-gray-400">
                {userEmail || "Administrator"}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;