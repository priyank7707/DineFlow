import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Fast Food",
    description: "Pizza, Burger & Sandwich",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Main Course",
    description: "Thali, Paneer & Indian Classics",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Desserts",
    description: "Sweet Treats & Desserts",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Beverages",
    description: "Juices, Coffee & Shakes",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&auto=format&fit=crop&q=80",
  },
];

function FoodCategories() {
  return (
    <section className="bg-[#101719] px-4 py-10 sm:px-8 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#29C7BD] sm:text-sm">
              Explore Categories
            </p>

            <h2 className="text-2xl font-bold text-white sm:text-4xl">
              Browse Our Food Menu
            </h2>

            <p className="mt-3 text-sm text-gray-400 sm:text-base">
              Discover delicious food from our different categories.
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
          {categories.map((category) => (
            <Link
              to={`/menu?category=${encodeURIComponent(category.name)}`}
              key={category.name}
              className="group overflow-hidden rounded-2xl border border-white/5 bg-[#1B2528] transition duration-300 hover:-translate-y-1 hover:border-[#29C7BD]/40"
            >
              <div className="h-40 overflow-hidden sm:h-52">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="flex items-center justify-between gap-2 p-3 sm:p-5">
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white sm:text-lg">
                    {category.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                    {category.description}
                  </p>
                </div>

                <ArrowRight
                  size={18}
                  className="shrink-0 text-[#29C7BD] transition group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FoodCategories;