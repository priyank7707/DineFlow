import { useEffect, useState } from "react";
import {
  CalendarCheck,
  Table2,
  ShoppingBag,
  IndianRupee,
} from "lucide-react";

import Sidebar from "../../components/Admin/Sidebar";
import Header from "../../components/Admin/Header";
import DashboardCard from "../../components/Admin/DashboardCard";
import RecentBookings from "../../components/Admin/RecentBookings";
import {
  DEFAULT_TABLES,
  STORAGE_KEYS,
  isPaidOrServedOrder,
  readSeededStorage,
  readStorage,
} from "../../utils/restaurantData";

import Tables from "./Tables";
import Bookings from "./Bookings";
import Menu from "./Menu";
import Categories from "./Categories";
import Orders from "./Orders";
import Payments from "./Payments";
import Customers from "./Customers";
import Reviews from "./Reviews";
import Reports from "./Reports";
import Settings from "./Settings";

const pageDetails = {
  Dashboard: {
    title: "Dashboard",
    subtitle: "Welcome back! Here's what's happening today.",
  },
  Tables: {
    title: "Table Management",
    subtitle: "Manage restaurant tables and their availability.",
  },
  Bookings: {
    title: "Bookings",
    subtitle: "Manage restaurant table bookings.",
  },
  Menu: {
    title: "Menu Management",
    subtitle: "Manage restaurant menu items and categories.",
  },
  Categories: {
    title: "Categories Management",
    subtitle: "Manage your restaurant food categories.",
  },
  Orders: {
    title: "Orders Management",
    subtitle: "Manage restaurant orders and track their status.",
  },
  Payments: {
    title: "Payments Management",
    subtitle: "Manage restaurant payments and transactions.",
  },
  Customers: {
    title: "Customers Management",
    subtitle: "Manage restaurant customers and their information.",
  },
  Reviews: {
    title: "Customer Reviews",
    subtitle: "View and manage reviews submitted by your customers.",
  },
  Reports: {
    title: "Sales Reports",
    subtitle: "View restaurant sales and performance reports.",
  },
  Settings: {
    title: "Settings",
    subtitle: "Manage your admin profile and restaurant details.",
  },
};

function Dashboard({ user, onLogout }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");
  const [metrics, setMetrics] = useState(() => ({
    bookings: readStorage(STORAGE_KEYS.BOOKINGS, []),
    tables: readSeededStorage(STORAGE_KEYS.TABLES, DEFAULT_TABLES),
    orders: readStorage(STORAGE_KEYS.ORDERS, []),
  }));

  useEffect(() => {
    const syncMetrics = () => {
      setMetrics({
        bookings: readStorage(STORAGE_KEYS.BOOKINGS, []),
        tables: readSeededStorage(STORAGE_KEYS.TABLES, DEFAULT_TABLES),
        orders: readStorage(STORAGE_KEYS.ORDERS, []),
      });
    };

    window.addEventListener("focus", syncMetrics);
    window.addEventListener("storage", syncMetrics);
    window.addEventListener("bookingsUpdated", syncMetrics);
    window.addEventListener("ordersUpdated", syncMetrics);
    window.addEventListener("tablesUpdated", syncMetrics);

    return () => {
      window.removeEventListener("focus", syncMetrics);
      window.removeEventListener("storage", syncMetrics);
      window.removeEventListener("bookingsUpdated", syncMetrics);
      window.removeEventListener("ordersUpdated", syncMetrics);
      window.removeEventListener("tablesUpdated", syncMetrics);
    };
  }, []);

  const pendingBookings = metrics.bookings.filter(
    (b) => !b.status || b.status === "Pending"
  ).length;
  const availableTables = metrics.tables.filter(
    (t) => t.status === "Available"
  ).length;
  const pendingOrders = metrics.orders.filter(
    (o) => !o.status || o.status === "Pending"
  ).length;
  const paidOrders = metrics.orders.filter(isPaidOrServedOrder);
  const totalRevenue = paidOrders.reduce(
    (sum, o) => sum + Number(o.total || 0),
    0
  );

  const dashboardData = [
    {
      title: "Total Bookings",
      value: metrics.bookings.length,
      icon: CalendarCheck,
      change: `${pendingBookings} pending`,
      description: "Restaurant bookings",
    },
    {
      title: "Total Tables",
      value: metrics.tables.length,
      icon: Table2,
      change: `${availableTables} available`,
      description: "Restaurant tables",
    },
    {
      title: "Total Orders",
      value: metrics.orders.length,
      icon: ShoppingBag,
      change: `${pendingOrders} pending`,
      description: "Restaurant orders",
    },
    {
      title: "Total Revenue",
      value: `₹${totalRevenue}`,
      icon: IndianRupee,
      change: `${paidOrders.length} settled`,
      description: "Served & paid orders",
    },
  ];

  const currentPage = pageDetails[activePage];

  const renderPage = () => {
    switch (activePage) {
      case "Tables":
        return <Tables />;

      case "Bookings":
        return <Bookings />;

      case "Menu":
        return <Menu />;

      case "Categories":
        return <Categories />;

      case "Orders":
        return <Orders />;

      case "Payments":
        return <Payments />;

      case "Customers":
        return <Customers />;

      case "Reviews":
        return <Reviews />;

      case "Reports":
        return <Reports />;

      case "Settings":
        return <Settings user={user} />;

      default:
        return (
          <>
            <div className="mb-7">
              <h2 className="text-xl font-bold text-white">
                Overview
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                Here's an overview of your restaurant.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {dashboardData.map((item) => (
                <DashboardCard
                  key={item.title}
                  title={item.title}
                  value={item.value}
                  icon={item.icon}
                  change={item.change}
                  description={item.description}
                />
              ))}
            </div>

            <div className="mt-8">
              <RecentBookings
                bookings={metrics.bookings}
                onViewAll={() => setActivePage("Bookings")}
              />
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#101719]">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        userName={user?.name}
        userEmail={user?.email}
        onLogout={onLogout}
        activeItem={activePage}
        onNavigate={setActivePage}
      />

      <main className="min-h-screen lg:ml-72">
        <Header
          title={currentPage.title}
          subtitle={currentPage.subtitle}
          userName={user?.name}
          userEmail={user?.email}
          onMenuClick={() => setIsSidebarOpen(true)}
          onLogout={onLogout}
          onNavigate={setActivePage}
        />

        <div className="p-5 sm:p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;