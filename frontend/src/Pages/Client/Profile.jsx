
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { User, Mail, Phone, MapPin, Pencil, Save, X, ArrowRight } from "lucide-react";
import Navbar from "../../components/Client/Navbar";
import Footer from "../../components/Client/Footer";
import {
  STORAGE_KEYS,
  readStorage,
  writeStorage,
} from "../../utils/restaurantData";

function Profile() {
  const [customer, setCustomer] = useState(() =>
    readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {})
  );

  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState(() => ({
    name: customer.name || "",
    email: customer.email || "",
    phone: customer.phone || "",
    address: customer.address || "",
  }));

  const [error, setError] = useState("");

  useEffect(() => {
    const syncAuth = () => {
      const latest = readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {});
      setCustomer(latest);
      setProfile({
        name: latest.name || "",
        email: latest.email || "",
        phone: latest.phone || "",
        address: latest.address || "",
      });
    };

    window.addEventListener("storage", syncAuth);
    window.addEventListener("customerAuthUpdated", syncAuth);

    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("customerAuthUpdated", syncAuth);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile({
      ...profile,
      [name]: name === "phone" ? value.replace(/\D/g, "") : value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!customer.email) {
      setError("Please login to update your profile.");
      return;
    }

    if (!profile.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[0-9]{10}$/.test(profile.phone.trim())) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    const updatedCustomer = {
      ...customer,
      ...profile,
      name: profile.name.trim(),
      email: customer.email,
      phone: profile.phone.trim(),
      address: profile.address.trim(),
    };

    const customers = readStorage(STORAGE_KEYS.CUSTOMERS, []);

    const updatedCustomers = customers.map((item) =>
      item.email?.trim().toLowerCase() === customer.email?.trim().toLowerCase()
        ? { ...item, ...updatedCustomer }
        : item
    );

    writeStorage(STORAGE_KEYS.CUSTOMERS, updatedCustomers);
    writeStorage(
      STORAGE_KEYS.CUSTOMER_AUTH,
      updatedCustomer,
      "customerAuthUpdated"
    );

    setCustomer(updatedCustomer);
    setProfile(updatedCustomer);
    setIsEditing(false);
    setError("");

    alert("Profile updated successfully!");
  };

  const handleCancel = () => {
    setProfile({
      name: customer.name || "",
      email: customer.email || "",
      phone: customer.phone || "",
      address: customer.address || "",
    });

    setError("");
    setIsEditing(false);
  };

  const fields = [
    { label: "Full Name", name: "name", type: "text", icon: User },
    { label: "Email Address", name: "email", type: "email", icon: Mail },
    { label: "Phone Number", name: "phone", type: "tel", icon: Phone },
    { label: "Address", name: "address", type: "text", icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-[#101719] text-white">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="mb-8">
          <h1 className="text-2xl font-bold sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Manage your personal information
          </p>
        </div>

        {!customer.email ? (
          <div className="rounded-2xl border border-white/10 bg-[#1B2528] px-6 py-16 text-center">
            <User size={48} className="mx-auto mb-4 text-[#29C7BD]" />

            <h2 className="text-xl font-semibold">
              Please Login First
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm text-gray-400">
              Login to your account to view and edit your profile details.
            </p>

            <Link
              to="/login"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B8787] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
            >
              Login Now
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-[#1B2528] p-5 sm:p-8"
        >
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0B8787]">
              <User size={32} />
            </div>

            <div>
              <h2 className="text-xl font-semibold">
                {profile.name || "Your Name"}
              </h2>

              <p className="text-sm text-gray-400">
                Customer Account
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {fields.map(({ label, name, type, icon: Icon }) => (
              <div key={name}>
                <label
                  htmlFor={name}
                  className="mb-2 block text-sm text-gray-300"
                >
                  {label}
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101719] px-4">
                  <Icon
                    size={18}
                    className="shrink-0 text-[#29C7BD]"
                  />

                  <input
                    id={name}
                    type={type}
                    name={name}
                    value={profile[name]}
                    onChange={handleChange}
                    disabled={!isEditing || name === "email"}
                    placeholder={`Enter ${label.toLowerCase()}`}
                    maxLength={name === "phone" ? 10 : undefined}
                    className="w-full bg-transparent py-3 outline-none placeholder:text-gray-500 disabled:text-gray-400"
                  />
                </div>
              </div>
            ))}
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-400">
              {error}
            </p>
          )}

          <div className="mt-8 flex flex-col-reverse justify-end gap-3 sm:flex-row">
            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold text-gray-300 transition hover:bg-white/5"
                >
                  <X size={18} />
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#0B8787] px-6 py-3 text-sm font-semibold transition hover:bg-[#29C7BD] hover:text-[#101719]"
                >
                  <Save size={18} />
                  Save Changes
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#0B8787] px-6 py-3 text-sm font-semibold transition hover:bg-[#29C7BD] hover:text-[#101719]"
              >
                <Pencil size={18} />
                Edit Profile
              </button>
            )}
          </div>
        </form>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Profile;
