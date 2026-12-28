import { useState } from "react";
import { UserRound, Store, Save } from "lucide-react";
import {
  DEFAULT_SETTINGS,
  STORAGE_KEYS,
  readSeededStorage,
  writeStorage,
} from "../../utils/restaurantData";

function Settings({ user }) {
  const [formData, setFormData] = useState(() =>
    readSeededStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)
  );
  const [savedMessage, setSavedMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setSavedMessage("");
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.restaurantName.trim() ||
      !formData.address.trim() ||
      !formData.phone.trim() ||
      !formData.email.trim() ||
      !formData.openingHours.trim()
    ) {
      setError("Please fill all restaurant detail fields.");
      return;
    }

    const updatedSettings = {
      restaurantName: formData.restaurantName.trim(),
      address: formData.address.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      openingHours: formData.openingHours.trim(),
    };

    if (
      writeStorage(
        STORAGE_KEYS.SETTINGS,
        updatedSettings,
        "settingsUpdated"
      )
    ) {
      setFormData(updatedSettings);
      setSavedMessage("Restaurant settings saved successfully!");
      setError("");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Settings
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          Manage your admin profile and restaurant details.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#1B2528] p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#0B8787]/20 p-3">
            <UserRound size={22} className="text-[#29C7BD]" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Admin Profile</h3>
            <p className="text-sm text-gray-400">
              Currently signed-in administrator details.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#101719] p-4">
            <p className="text-xs text-gray-400">Admin Name</p>
            <p className="mt-1 font-medium text-white">
              {user?.name || "Admin"}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#101719] p-4">
            <p className="text-xs text-gray-400">Admin Email</p>
            <p className="mt-1 break-all font-medium text-[#29C7BD]">
              {user?.email || "Administrator"}
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/10 bg-[#1B2528] p-5 sm:p-6"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#0B8787]/20 p-3">
            <Store size={22} className="text-[#29C7BD]" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Restaurant Details</h3>
            <p className="text-sm text-gray-400">
              Update contact details and opening hours shown across the website.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="restaurantName"
              className="mb-2 block text-sm font-medium text-gray-300"
            >
              Restaurant Name
            </label>
            <input
              id="restaurantName"
              name="restaurantName"
              value={formData.restaurantName}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/10 bg-[#101719] px-4 py-3 text-sm text-white outline-none focus:border-[#29C7BD]"
            />
          </div>

          <div>
            <label
              htmlFor="restaurantEmail"
              className="mb-2 block text-sm font-medium text-gray-300"
            >
              Contact Email
            </label>
            <input
              id="restaurantEmail"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/10 bg-[#101719] px-4 py-3 text-sm text-white outline-none focus:border-[#29C7BD]"
            />
          </div>

          <div>
            <label
              htmlFor="restaurantPhone"
              className="mb-2 block text-sm font-medium text-gray-300"
            >
              Contact Phone
            </label>
            <input
              id="restaurantPhone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/10 bg-[#101719] px-4 py-3 text-sm text-white outline-none focus:border-[#29C7BD]"
            />
          </div>

          <div>
            <label
              htmlFor="openingHours"
              className="mb-2 block text-sm font-medium text-gray-300"
            >
              Opening Hours
            </label>
            <input
              id="openingHours"
              name="openingHours"
              value={formData.openingHours}
              onChange={handleChange}
              placeholder="Monday - Sunday | 10:00 AM - 10:00 PM"
              className="w-full rounded-xl border border-white/10 bg-[#101719] px-4 py-3 text-sm text-white outline-none focus:border-[#29C7BD]"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="restaurantAddress"
              className="mb-2 block text-sm font-medium text-gray-300"
            >
              Address
            </label>
            <input
              id="restaurantAddress"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/10 bg-[#101719] px-4 py-3 text-sm text-white outline-none focus:border-[#29C7BD]"
            />
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
        {savedMessage && (
          <p className="mt-4 text-sm text-[#29C7BD]">{savedMessage}</p>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-[#0B8787] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
          >
            <Save size={18} />
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}

export default Settings;
