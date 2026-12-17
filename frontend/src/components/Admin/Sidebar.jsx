
import { useState } from "react";
import {
  LayoutDashboard,
  Table2,
  CalendarCheck,
  Utensils,
  ShoppingBag,
  Users,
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
  { name: "Orders", icon: ShoppingBag },
  { name: "Customers", icon: Users },
  { name: "Settings", icon: Settings },
];

function Sidebar({
  isOpen: controlledIsOpen,
  onClose,
  userName,
  userEmail,
  onLogout,
}) {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [internalIsOpen, setInternalIsOpen] = useState(false);

  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  const closeSidebar = () => {
    if (onClose) onClose();
    if (!isControlled) setInternalIsOpen(false);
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
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/5 bg-[#1B2528] transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/5 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B8787]">
              <Utensils size={22} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">DineFlow</h2>
              <p className="text-xs text-[#29C7BD]">Admin Panel</p>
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

        <div className="px-5 pt-7">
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
                  onClick={() => {
                    setActiveItem(item.name);
                    closeSidebar();
                  }}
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

        <div className="mt-auto border-t border-white/5 p-5">
          <button
            type="button"
            onClick={() => {
              closeSidebar();
              if (onLogout) onLogout();
            }}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>

          <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#253336] p-3">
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
