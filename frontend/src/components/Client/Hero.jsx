
import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Star } from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#101719]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-8 sm:py-14 lg:min-h-[600px] lg:grid-cols-2 lg:gap-12 lg:py-20">
        <div className="relative z-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#29C7BD]/20 bg-[#0B8787]/10 px-3 py-2 sm:px-4">
            <Star size={15} className="shrink-0 fill-[#29C7BD] text-[#29C7BD]" />
            <span className="text-xs font-medium text-[#29C7BD] sm:text-sm">
              Delicious Food, Beautiful Moments
            </span>
          </div>

          <h1 className="text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Enjoy Delicious
            <span className="block text-[#29C7BD]">Food & Great</span>
            Dining Experience
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-6 text-gray-400 sm:mt-6 sm:text-lg sm:leading-8">
            Discover delicious dishes, explore our menu, order your
            favourite food and reserve your table with ease.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B8787] px-6 py-3 font-semibold text-white transition hover:bg-[#096f6f]"
            >
              Explore Menu
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#29C7BD] px-6 py-3 font-semibold text-[#29C7BD] transition hover:bg-[#29C7BD] hover:text-[#101719]"
            >
              <CalendarCheck size={18} />
              Book a Table
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-sm font-bold text-white sm:text-base">Fresh</p>
              <p className="text-xs text-gray-400 sm:text-sm">Quality Food</p>
            </div>
            <div>
              <p className="text-sm font-bold text-white sm:text-base">Easy</p>
              <p className="text-xs text-gray-400 sm:text-sm">Online Ordering</p>
            </div>
            <div>
              <p className="text-sm font-bold text-white sm:text-base">Quick</p>
              <p className="text-xs text-gray-400 sm:text-sm">Table Booking</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-5 rounded-full bg-[#0B8787]/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 sm:rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200"
              alt="Fresh vegetable salad"
              className="h-56 w-full object-cover sm:h-80 lg:h-[450px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#101719]/80 via-transparent to-transparent" />

            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
              <p className="text-xs font-medium text-[#29C7BD] sm:text-sm">
                Welcome to DineFlow
              </p>
              <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                Taste the Difference
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
