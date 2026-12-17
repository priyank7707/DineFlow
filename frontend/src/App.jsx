
import { useState } from "react";
import AdminLogin from "./Pages/Admin/AdminLogin";
import Dashboard from "./Pages/Admin/Dashboard";
import { AUTH_STORAGE_KEY, findAuthorizedAdmin } from "./utils/adminAuth";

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
      // Ignore storage errors and keep in-memory auth state
    }
    setAuthUser(authorized);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setAuthUser(null);
  };

  if (!authUser) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return <Dashboard user={authUser} onLogout={handleLogout} />;
}

export default App;