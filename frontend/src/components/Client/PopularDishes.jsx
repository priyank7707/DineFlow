import { ArrowRight, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

const dishes = [
  {
    name: "Margherita Pizza",
    category: "Fast Food",
    price: "₹249",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Classic Burger",
    category: "Fast Food",
    price: "₹149",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Gujarati Thali",
    category: "Main Course",
    price: "₹199",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Vanilla Ice Cream",
    category: "Desserts",
    price: "₹99",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop&q=80",
  },
];

function PopularDishes() {
  return (
    <section className="bg-[#101719] px-4 py-10 sm:px-8 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#29C7BD] sm:text-sm">
              Our Special Menu
            </p>

            <h2 className="text-2xl font-bold text-white sm:text-4xl">
              Popular Dishes
            </h2>

            <p className="mt-3 text-sm text-gray-400 sm:text-base">
              Explore our delicious food collection.
            </p>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#29C7BD] transition hover:text-white sm:self-auto"
          >
            View All
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 min-[400px]:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {dishes.map((dish) => (
            <div
              key={dish.name}
              className="overflow-hidden rounded-2xl border border-white/5 bg-[#1B2528] transition duration-300 hover:-translate-y-1 hover:border-[#29C7BD]/40"
            >
              <div className="h-40 overflow-hidden sm:h-52">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>

              <div className="p-3 sm:p-5">
                <p className="text-xs text-[#29C7BD] sm:text-sm">
                  {dish.category}
                </p>

                <h3 className="mt-2 text-base font-bold text-white sm:text-lg">
                  {dish.name}
                </h3>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-lg font-bold text-[#29C7BD]">
                    {dish.price}
                  </span>

                  <Link
                    to="/menu"
                    aria-label={`View ${dish.name} in menu`}
                    className="rounded-xl bg-[#0B8787] p-2.5 text-white transition hover:bg-[#29C7BD] hover:text-[#101719] sm:p-3"
                  >
                    <ShoppingCart size={20} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PopularDishes;