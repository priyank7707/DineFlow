import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./Pages/Client/Home";
import Menu from "./Pages/Client/Menu";
import Cart from "./Pages/Client/Cart";
import Login from "./Pages/Client/Login";
import Register from "./Pages/Client/Register";
import SplashScreen from "./components/SplashScreen";
import ForgotPassword from "./Pages/Client/ForgotPassword";
import Booking from "./Pages/Client/Booking";
import Checkout from "./Pages/Client/Checkout";
import Profile from "./Pages/Client/Profile";
import MyOrders from "./Pages/Client/MyOrders";
import Review from "./Pages/Client/Review";
import OrderSuccess from "./Pages/Client/OrderSuccess";
import MyBookings from "./Pages/Client/MyBookings";
import CustomerDashboard from "./Pages/Client/CustomerDashboard";

import AdminLogin from "./Pages/Admin/AdminLogin";
import Dashboard from "./Pages/Admin/Dashboard";

import {
  AUTH_STORAGE_KEY,
  findAuthorizedAdmin,
} from "./utils/adminAuth";

function getStoredAuth() {
  try {
    const raw =
      localStorage.getItem(AUTH_STORAGE_KEY) ||
      sessionStorage.getItem(AUTH_STORAGE_KEY);

    if (!raw) return null;

    const parsed = JSON.parse(raw);
    return findAuthorizedAdmin(parsed?.email);
  } catch {
    return null;
  }
}

function App() {
  const [authUser, setAuthUser] = useState(getStoredAuth);

  const handleLogin = ({ user, rememberMe }) => {
    const authorized = findAuthorizedAdmin(user?.email);

    if (!authorized) return;

    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);

      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authorized));
    } catch {
      return;
    }

    setAuthUser(authorized);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      return;
    }

    setAuthUser(null);
  };

  return (
    <BrowserRouter>
      <SplashScreen />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/review" element={<Review />} />
        <Route path="/my-bookings" element={<MyBookings />} />

        <Route
          path="/customer-dashboard"
          element={<CustomerDashboard />}
        />

        <Route
          path="/admin"
          element={
            authUser ? (
              <Dashboard user={authUser} onLogout={handleLogout} />
            ) : (
              <AdminLogin onLogin={handleLogin} />
            )
          }
        />

        <Route path="/admin/login" element={<Navigate to="/admin" replace />} />
        <Route
          path="/admin/dashboard"
          element={<Navigate to="/admin" replace />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;