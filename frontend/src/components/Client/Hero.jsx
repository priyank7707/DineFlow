import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Star, UtensilsCrossed } from "lucide-react";

function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 8, y: y * -8 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section className="relative overflow-hidden bg-[#101719]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-8 sm:py-14 lg:min-h-[560px] lg:grid-cols-[0.82fr_1.18fr] lg:gap-10 lg:py-14">
        <div className="hero-copy relative z-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#29C7BD]/20 bg-[#0B8787]/10 px-3 py-2 sm:px-4">
            <Star size={15} className="shrink-0 fill-[#29C7BD] text-[#29C7BD]" />
            <span className="text-xs font-medium text-[#29C7BD] sm:text-sm">
              Delicious Food, Beautiful Moments
            </span>
          </div>

          <h1 className="text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Enjoy Delicious
            <span className="block text-[#29C7BD]">Food &amp; Great</span>
            Dining Experience
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-6 text-gray-400 sm:mt-6 sm:text-lg sm:leading-8">
            Discover delicious dishes, explore our menu, order your favourite food
            and reserve your table with ease.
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

        <div
          className="hero-photo-stage relative mx-auto mb-5 w-full max-w-[820px] lg:mb-4"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
        >
          <div className="absolute -inset-5 rounded-full bg-[#0B8787]/20 blur-3xl" />

          <div
            className="hero-photo-card relative overflow-visible rounded-2xl border border-white/10 sm:rounded-3xl"
            style={{ transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}
          >
            <div className="overflow-hidden rounded-2xl sm:rounded-3xl">
              <img
                src="/hero-thali.jpg"
                alt="Traditional Indian thali with curry, rice and fresh dishes"
                className="h-72 w-full object-cover sm:h-[390px] lg:h-[400px]"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#101719]/25 via-transparent to-transparent sm:rounded-3xl" />
            </div>

            <div className="hero-tagline-card absolute -bottom-7 left-4 z-20 flex min-w-[260px] max-w-[calc(100%-2rem)] items-center gap-3.5 rounded-2xl border border-[#29C7BD]/25 bg-[#1B2528]/90 px-4 py-3 text-white shadow-[0_16px_40px_rgba(0,0,0,.45)] backdrop-blur-md sm:left-6 sm:px-5 sm:py-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#29C7BD]/25 bg-[#0B8787]/20 text-[#29C7BD]">
                <UtensilsCrossed size={22} />
              </div>

              <div>
                <p className="text-sm font-bold text-white sm:text-base">
                  Fresh &amp; Delicious
                </p>
                <p className="mt-0.5 text-xs text-gray-300">
                  Quality food, great dining
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
