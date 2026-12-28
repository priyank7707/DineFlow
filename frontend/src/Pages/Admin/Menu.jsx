
import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Utensils,
  ImagePlus,
  X,
} from "lucide-react";

const categories = [
  "All",
  "Starter",
  "Main Course",
  "Fast Food",
  "Desserts",
  "Beverages",
];

const initialMenu = [
  {
    id: 1,
    name: "Soup",
    category: "Starter",
    price: 220,
    status: "Available",
    image: "",
  },
  {
    id: 2,
    name: "Margherita Pizza",
    category: "Fast Food",
    price: 299,
    status: "Available",
    image: "",
  },
  {
    id: 3,
    name: "Cold Coffee",
    category: "Beverages",
    price: 120,
    status: "Unavailable",
    image: "",
  },
];

function normalizeCategory(item) {
  const name = item.name?.trim().toLowerCase();

  if (name === "margherita pizza" || name === "burger" ||
      name === "sandwich" || name === "pasta") {
    return "Fast Food";
  }

  if (
    name === "gujarati thali" ||
    name === "punjabi thali" ||
    name === "dal rice" ||
    name === "paneer butter masala" ||
    name === "veg biryani"
  ) {
    return "Main Course";
  }

  if (
    name === "ice cream" ||
    name === "cake" ||
    name === "brownie" ||
    name === "gulab jamun"
  ) {
    return "Desserts";
  }

  if (
    name === "cold coffee" ||
    name === "tea" ||
    name === "fresh juice" ||
    name === "milkshake"
  ) {
    return "Beverages";
  }

  if (
    name === "soup" ||
    name === "manchurian" ||
    name === "paneer tikka" ||
    name === "french fries"
  ) {
    return "Starter";
  }

  return categories.includes(item.category)
    ? item.category
    : "Starter";
}

function Menu() {
  const [menuItems, setMenuItems] = useState(() => {
    try {
      const savedItems = localStorage.getItem("menuItems");

      const items = savedItems
        ? JSON.parse(savedItems)
        : initialMenu;

      return items.map((item) => ({
        ...item,
        category: normalizeCategory(item),
      }));
    } catch {
      return initialMenu;
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "Starter",
    price: "",
    status: "Available",
    image: "",
  });

  useEffect(() => {
    try {
      localStorage.setItem("menuItems", JSON.stringify(menuItems));
      window.dispatchEvent(new Event("menuUpdated"));
    } catch {
      alert("Unable to save menu items. Please check storage space.");
    }
  }, []);

  const saveMenuItems = (updatedItems) => {
    try {
      localStorage.setItem("menuItems", JSON.stringify(updatedItems));
      setMenuItems(updatedItems);
      window.dispatchEvent(new Event("menuUpdated"));
      return true;
    } catch {
      alert(
        "Storage limit exceeded. Please use smaller food images and try again."
      );
      return false;
    }
  };

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  const openAddForm = () => {
    setEditId(null);
    setFormData({
      name: "",
      category: "Starter",
      price: "",
      status: "Available",
      image: "",
    });
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditId(item.id);
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price,
      status: item.status,
      image: item.image || "",
    });
    setShowForm(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Please select an image smaller than 5MB.");
      e.target.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      const maxWidth = 900;
      const maxHeight = 900;

      let width = image.width;
      let height = image.height;

      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(
          maxWidth / width,
          maxHeight / height
        );

        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, width, height);

      const compressedImage = canvas.toDataURL("image/jpeg", 0.72);

      setFormData((prev) => ({
        ...prev,
        image: compressedImage,
      }));

      URL.revokeObjectURL(imageUrl);
      e.target.value = "";
    };

    image.onerror = () => {
      URL.revokeObjectURL(imageUrl);
      alert("Unable to load this image. Please try another image.");
      e.target.value = "";
    };

    image.src = imageUrl;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || Number(formData.price) <= 0) {
      return;
    }

    let updatedItems;

    if (editId) {
      updatedItems = menuItems.map((item) =>
        item.id === editId
          ? {
              ...item,
              ...formData,
              price: Number(formData.price),
            }
          : item
      );
    } else {
      updatedItems = [
        ...menuItems,
        {
          id: Date.now(),
          ...formData,
          price: Number(formData.price),
        },
      ];
    }

    if (saveMenuItems(updatedItems)) {
      setShowForm(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      const updatedItems = menuItems.filter((item) => item.id !== id);
      saveMenuItems(updatedItems);
    }
  };

  const toggleStatus = (id) => {
    const updatedItems = menuItems.map((item) =>
      item.id === id
        ? {
            ...item,
            status:
              item.status === "Available"
                ? "Unavailable"
                : "Available",
          }
        : item
    );

    saveMenuItems(updatedItems);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-white">Menu Items</h2>
          <p className="mt-1 text-sm text-gray-400">
            Manage your restaurant food items and prices.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#0B8787] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#096f70]"
        >
          <Plus size={18} />
          Add Menu Item
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total Items",
            value: menuItems.length,
            icon: Utensils,
          },
          {
            label: "Available Items",
            value: menuItems.filter(
              (item) => item.status === "Available"
            ).length,
            icon: Utensils,
          },
          {
            label: "Categories",
            value: 5,
            icon: Utensils,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-700 bg-[#1B2528] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">{stat.label}</p>
              <stat.icon className="text-[#29C7BD]" size={20} />
            </div>
            <h3 className="mt-3 text-2xl font-bold text-white">
              {stat.value}
            </h3>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-gray-700 bg-[#1B2528] p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search menu items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-700 bg-[#101719] py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-[#0B8787]"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-gray-700 bg-[#101719] px-4 py-2.5 text-sm text-white outline-none focus:border-[#0B8787]"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead>
              <tr className="border-b border-gray-700 text-sm text-gray-400">
                <th className="px-4 py-4 font-medium">Image</th>
                <th className="px-4 py-4 font-medium">Item Name</th>
                <th className="px-4 py-4 font-medium">Category</th>
                <th className="px-4 py-4 font-medium">Price</th>
                <th className="px-4 py-4 font-medium">Availability</th>
                <th className="px-4 py-4 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredItems.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-700/70 text-sm last:border-0"
                >
                  <td className="px-4 py-3">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-12 w-12 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#101719] text-[#29C7BD]">
                        <Utensils size={20} />
                      </div>
                    )}
                  </td>

                  <td className="px-4 py-4 font-medium text-white">
                    {item.name}
                  </td>

                  <td className="px-4 py-4 text-gray-400">
                    {item.category}
                  </td>

                  <td className="px-4 py-4 text-white">
                    ₹{item.price}
                  </td>

                  <td className="px-4 py-4">
                    <button
                      onClick={() => toggleStatus(item.id)}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        item.status === "Available"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {item.status}
                    </button>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => openEditForm(item)}
                        className="text-[#29C7BD] hover:text-white"
                        title="Edit"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-400 hover:text-red-300"
                        title="Delete"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredItems.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="py-10 text-center text-gray-400"
                  >
                    No menu items found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4">
          <form
            onSubmit={handleSubmit}
            className="my-auto w-full max-w-md space-y-4 rounded-2xl border border-gray-700 bg-[#1B2528] p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                {editId ? "Edit Menu Item" : "Add Menu Item"}
              </h2>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-gray-400 transition hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Food Image
              </label>

              <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-gray-600 bg-[#101719] transition hover:border-[#29C7BD]">
                {formData.image ? (
                  <div className="relative w-full">
                    <img
                      src={formData.image}
                      alt="Food preview"
                      className="h-40 w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setFormData((prev) => ({
                          ...prev,
                          image: "",
                        }));
                      }}
                      className="absolute right-2 top-2 rounded-full bg-black/70 p-2 text-white hover:bg-red-500"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 p-5 text-center">
                    <ImagePlus size={30} className="text-[#29C7BD]" />
                    <span className="text-sm font-medium text-white">
                      Upload Food Image
                    </span>
                    <span className="text-xs text-gray-400">
                      PNG, JPG or WEBP (Max 5MB)
                    </span>
                  </div>
                )}

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            <input
              type="text"
              placeholder="Item name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
              className="w-full rounded-lg border border-gray-700 bg-[#101719] px-4 py-3 text-sm text-white outline-none focus:border-[#0B8787]"
            />

            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full rounded-lg border border-gray-700 bg-[#101719] px-4 py-3 text-sm text-white outline-none focus:border-[#0B8787]"
            >
              {categories
                .filter((item) => item !== "All")
                .map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
            </select>

            <input
              type="number"
              min="1"
              placeholder="Price"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              required
              className="w-full rounded-lg border border-gray-700 bg-[#101719] px-4 py-3 text-sm text-white outline-none focus:border-[#0B8787]"
            />

            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
              className="w-full rounded-lg border border-gray-700 bg-[#101719] px-4 py-3 text-sm text-white outline-none focus:border-[#0B8787]"
            >
              <option>Available</option>
              <option>Unavailable</option>
            </select>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-gray-600 px-4 py-2 text-sm text-gray-300 hover:bg-[#263437]"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-lg bg-[#0B8787] px-4 py-2 text-sm font-semibold text-white hover:bg-[#096f70]"
              >
                {editId ? "Update Item" : "Save Item"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Menu;
