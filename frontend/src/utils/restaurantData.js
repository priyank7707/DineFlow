export const STORAGE_KEYS = {
  MENU: "menuItems",
  CATEGORIES: "categories",
  TABLES: "tables",
  BOOKINGS: "bookings",
  ORDERS: "orders",
  LATEST_ORDER: "latestOrder",
  CART: "cart",
  CUSTOMERS: "customers",
  CUSTOMER_AUTH: "customerAuth",
  REVIEWS: "reviews",
  SETTINGS: "restaurantSettings",
};

export const DEFAULT_CATEGORIES = [
  { id: 1, name: "Starter" },
  { id: 2, name: "Main Course" },
  { id: 3, name: "Fast Food" },
  { id: 4, name: "Desserts" },
  { id: 5, name: "Beverages" },
];

export const DEFAULT_MENU_ITEMS = [
  {
    id: 1,
    name: "Veg Manchurian",
    category: "Starter",
    price: 180,
    status: "Available",
    image: "",
  },
  {
    id: 2,
    name: "Tomato Soup",
    category: "Starter",
    price: 140,
    status: "Available",
    image: "",
  },
  {
    id: 3,
    name: "Gujarati Thali",
    category: "Main Course",
    price: 199,
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    name: "Paneer Butter Masala",
    category: "Main Course",
    price: 240,
    status: "Available",
    image: "",
  },
  {
    id: 5,
    name: "Margherita Pizza",
    category: "Fast Food",
    price: 249,
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: 6,
    name: "Classic Burger",
    category: "Fast Food",
    price: 149,
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: 7,
    name: "Vanilla Ice Cream",
    category: "Desserts",
    price: 99,
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: 8,
    name: "Cold Coffee",
    category: "Beverages",
    price: 120,
    status: "Available",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&auto=format&fit=crop&q=80",
  },
];

export const DEFAULT_TABLES = [
  { id: 1, name: "Table 01", seats: 2, status: "Available" },
  { id: 2, name: "Table 02", seats: 4, status: "Occupied" },
  { id: 3, name: "Table 03", seats: 4, status: "Available" },
  { id: 4, name: "Table 04", seats: 6, status: "Reserved" },
];

export const DEFAULT_SETTINGS = {
  restaurantName: "DineFlow",
  address: "123 SG Highway, Ahmedabad, Gujarat",
  phone: "+91 98765 43210",
  email: "contact@dineflow.in",
  openingHours: "Monday - Sunday | 10:00 AM - 10:00 PM",
};

/**
 * Safely parses JSON from localStorage, returning fallback on missing/invalid data.
 */
export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;

    const parsed = JSON.parse(raw);
    if (parsed === null || parsed === undefined) return fallback;
    if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback;
    if (
      typeof fallback === "object" &&
      !Array.isArray(fallback) &&
      fallback !== null &&
      (typeof parsed !== "object" || Array.isArray(parsed))
    ) {
      return fallback;
    }

    return parsed;
  } catch {
    return fallback;
  }
}

/**
 * Safely serializes data to localStorage and optionally dispatches a window event.
 */
export function writeStorage(key, value, eventName) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    if (eventName) {
      window.dispatchEvent(new Event(eventName));
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Reads data from localStorage and seeds defaultValue if no entry is stored yet.
 */
export function readSeededStorage(key, defaultValue, eventName) {
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(defaultValue) && Array.isArray(parsed)) {
        return parsed;
      }
      if (
        !Array.isArray(defaultValue) &&
        parsed &&
        typeof parsed === "object" &&
        !Array.isArray(parsed)
      ) {
        return { ...defaultValue, ...parsed };
      }
    }
  } catch {
    return defaultValue;
  }

  writeStorage(key, defaultValue, eventName);
  return defaultValue;
}

export function generateId() {
  return Date.now();
}

export function getCartItemKey(item) {
  return item?.id ?? item?.name;
}

export function formatOrderId(id) {
  const value = String(id ?? "");
  if (!value) return "ORD000000";
  return value.startsWith("ORD") ? value : `ORD${value.slice(-6)}`;
}

export function formatBookingId(id) {
  const value = String(id ?? "");
  if (!value) return "#BK000";
  if (value.startsWith("#") || value.startsWith("BOOK-")) return value;
  return `#BK${value}`;
}

export function formatDisplayDate(value, fallback = "N/A") {
  if (!value) return fallback;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function isPaidOrServedOrder(order) {
  if (!order || order.status === "Cancelled") return false;
  return order.status === "Served" || order.paymentStatus === "Successful";
}
