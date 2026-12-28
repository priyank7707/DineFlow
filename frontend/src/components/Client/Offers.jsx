import { ArrowRight, Tag } from "lucide-react";
import { Link } from "react-router-dom";

function Offers() {
  return (
    <section className="bg-[#101719] px-4 py-10 sm:px-6 sm:py-14 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 md:gap-6">

        <div className="relative overflow-hidden rounded-2xl bg-[#0B8787] p-6 sm:rounded-3xl sm:p-8 lg:p-10">
          <div className="relative z-10 max-w-sm">
            <span className="flex w-fit items-center gap-2 rounded-full bg-white/15 px-3 py-2 text-xs font-medium text-white sm:px-4 sm:text-sm">
              <Tag size={16} /> Special Offer
            </span>

            <h2 className="mt-4 text-2xl font-bold text-white sm:mt-6 sm:text-3xl lg:text-4xl">
              Delicious Food, Better Deals!
            </h2>

            <p className="mt-3 text-sm text-white/80 sm:mt-4 sm:text-base">
              Explore our menu and discover exciting food offers.
            </p>

            <Link
              to="/menu"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#0B8787] transition hover:bg-[#101719] hover:text-white sm:mt-7 sm:px-5 sm:py-3 sm:text-base"
            >
              Explore Menu <ArrowRight size={18} />
            </Link>
          </div>

          <div className="pointer-events-none absolute -bottom-16 -right-10 h-40 w-40 rounded-full border-[25px] border-white/10 sm:h-64 sm:w-64 sm:border-[35px]" />
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-[#29C7BD]/20 bg-[#1B2528] p-6 sm:rounded-3xl sm:p-8 lg:p-10">
          <div className="relative z-10 max-w-sm">
            <span className="flex w-fit items-center gap-2 rounded-full bg-[#29C7BD]/10 px-3 py-2 text-xs font-medium text-[#29C7BD] sm:px-4 sm:text-sm">
              <Tag size={16} /> Today's Special
            </span>

            <h2 className="mt-4 text-2xl font-bold text-white sm:mt-6 sm:text-3xl lg:text-4xl">
              Your Favourite Food Awaits!
            </h2>

            <p className="mt-3 text-sm text-gray-400 sm:mt-4 sm:text-base">
              Order your favourite dishes and enjoy a great dining experience.
            </p>

            <Link
              to="/menu"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0B8787] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719] sm:mt-7 sm:px-5 sm:py-3 sm:text-base"
            >
              Order Now <ArrowRight size={18} />
            </Link>
          </div>

          <div className="pointer-events-none absolute -bottom-16 -right-10 h-40 w-40 rounded-full border-[25px] border-[#29C7BD]/10 sm:h-64 sm:w-64 sm:border-[35px]" />
        </div>

      </div>
    </section>
  );
}

export default Offers;