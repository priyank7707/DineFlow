import { useEffect, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  DEFAULT_SETTINGS,
  STORAGE_KEYS,
  readSeededStorage,
} from "../../utils/restaurantData";

function Footer() {
  const [settings, setSettings] = useState(() =>
    readSeededStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)
  );

  useEffect(() => {
    const loadSettings = () => {
      setSettings(readSeededStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS));
    };

    window.addEventListener("storage", loadSettings);
    window.addEventListener("settingsUpdated", loadSettings);

    return () => {
      window.removeEventListener("storage", loadSettings);
      window.removeEventListener("settingsUpdated", loadSettings);
    };
  }, []);

  const hoursParts = String(settings.openingHours || DEFAULT_SETTINGS.openingHours)
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);

  return (
    <footer className="border-t border-white/5 bg-[#1B2528] px-4 pt-9 sm:px-6 sm:pt-12 lg:px-16 lg:pt-14">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 sm:mb-10">
          <Link to="/" className="flex w-fit items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-[#29C7BD] to-[#087575] shadow-lg shadow-[#0B8787]/20">
              <div className="absolute inset-1.25 rounded-full border border-white/40" />
              <div className="absolute inset-2.25 rounded-full border border-white/20" />
              <span className="relative text-2xl font-black text-white">D</span>
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-white shadow-sm" />
            </div>

            <span className="text-xl font-extrabold tracking-wide text-white sm:text-2xl">
              Dine<span className="text-[#29C7BD]">Flow</span>
            </span>
          </Link>

          <p className="mt-3 max-w-md text-sm leading-6 text-gray-400">
            Enjoy delicious food, great dining experiences and convenient
            online food ordering with DineFlow.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3">

          <div className="min-w-0">
            <h3 className="mb-4 text-base font-bold text-white sm:text-lg">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <Link to="/" className="w-fit transition hover:text-[#29C7BD]">
                Home
              </Link>

              <Link to="/menu" className="w-fit transition hover:text-[#29C7BD]">
                Our Menu
              </Link>

              <Link to="/booking" className="w-fit transition hover:text-[#29C7BD]">
                Book a Table
              </Link>

              <Link to="/cart" className="w-fit transition hover:text-[#29C7BD]">
                My Cart
              </Link>
            </div>
          </div>

          <div className="min-w-0">
            <h3 className="mb-4 text-base font-bold text-white sm:text-lg">
              Contact Us
            </h3>

            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <p className="flex items-start gap-2 wrap-break-word">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#29C7BD]" />
                <span className="min-w-0">{settings.address}</span>
              </p>

              <p className="flex items-start gap-2 wrap-break-word">
                <Phone size={17} className="mt-0.5 shrink-0 text-[#29C7BD]" />
                <span className="min-w-0">{settings.phone}</span>
              </p>

              <p className="flex items-start gap-2 break-all">
                <Mail size={17} className="mt-0.5 shrink-0 text-[#29C7BD]" />
                <span className="min-w-0">{settings.email}</span>
              </p>
            </div>
          </div>

          <div className="col-span-2 min-w-0 sm:col-span-2 lg:col-span-1">
            <h3 className="mb-4 text-base font-bold text-white sm:text-lg">
              Opening Hours
            </h3>

            <div className="flex items-start gap-3 text-sm text-gray-400">
              <Clock size={18} className="mt-0.5 shrink-0 text-[#29C7BD]" />

              <div className="min-w-0">
                <p>{hoursParts[0] || "Monday - Sunday"}</p>
                {hoursParts[1] && <p className="mt-2">{hoursParts[1]}</p>}
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="mt-8 border-t border-white/10 py-5 text-center text-xs text-gray-500 sm:mt-10 sm:py-6 sm:text-sm">
        © {new Date().getFullYear()} DineFlow. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;