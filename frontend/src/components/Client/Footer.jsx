import {
  ConciergeBell,
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#1B2528] px-4 pt-9 sm:px-6 sm:pt-12 lg:px-16 lg:pt-14">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 sm:mb-10">
          <Link to="/" className="flex w-fit items-center gap-3">
            <div className="rounded-xl bg-[#0B8787] p-2.5 text-white">
              <ConciergeBell size={24} />
            </div>

            <span className="text-xl font-bold text-white sm:text-2xl">
              Dine<span className="text-[#29C7BD]">Flow</span>
            </span>
          </Link>

          <p className="mt-3 max-w-md text-sm leading-6 text-gray-400">
            Enjoy delicious food, great dining experiences and convenient
            online food ordering with DineFlow.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3">

          <div>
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

          <div>
            <h3 className="mb-4 text-base font-bold text-white sm:text-lg">
              Contact Us
            </h3>

            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <p className="flex items-start gap-2 break-words">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#29C7BD]" />
                <span>Restaurant Address</span>
              </p>

              <p className="flex items-start gap-2 break-words">
                <Phone size={17} className="mt-0.5 shrink-0 text-[#29C7BD]" />
                <span>Contact Number</span>
              </p>

              <p className="flex items-start gap-2 break-all">
                <Mail size={17} className="mt-0.5 shrink-0 text-[#29C7BD]" />
                <span>Email Address</span>
              </p>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <h3 className="mb-4 text-base font-bold text-white sm:text-lg">
              Opening Hours
            </h3>

            <div className="flex items-start gap-3 text-sm text-gray-400">
              <Clock size={18} className="mt-0.5 shrink-0 text-[#29C7BD]" />

              <div>
                <p>Monday - Sunday</p>
                <p className="mt-2">10:00 AM - 10:00 PM</p>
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