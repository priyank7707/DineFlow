
import { useState } from "react";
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

const dashboardData = [
  {
    title: "Total Bookings",
    value: "128",
    icon: CalendarCheck,
    change: "+12.5%",
    description: "Compared to last month",
  },
  {
    title: "Total Tables",
    value: "24",
    icon: Table2,
    change: "+4",
    description: "Available tables",
  },
  {
    title: "Total Orders",
    value: "86",
    icon: ShoppingBag,
    change: "+8.2%",
    description: "Compared to last month",
  },
  {
    title: "Total Revenue",
    value: "₹45,800",
    icon: IndianRupee,
    change: "+15.3%",
    description: "Compared to last month",
  },
];

function Dashboard({ user, onLogout }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#101719]">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        userName={user?.name}
        userEmail={user?.email}
        onLogout={onLogout}
      />

      <main className="min-h-screen lg:ml-72">
        <Header
          userName={user?.name}
          userEmail={user?.email}
          onMenuClick={() => setIsSidebarOpen(true)}
          onLogout={onLogout}
        />

        <div className="p-5 sm:p-8">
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
            <RecentBookings />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
