
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Plus,
  Check,
  UtensilsCrossed,
} from "lucide-react";
import Navbar from "../../components/Client/Navbar";
import Footer from "../../components/Client/Footer";
import {
  DEFAULT_MENU_ITEMS,
  STORAGE_KEYS,
  getCartItemKey,
  readSeededStorage,
  readStorage,
  writeStorage,
} from "../../utils/restaurantData";

function getAdminItems() {
  return readSeededStorage(STORAGE_KEYS.MENU, DEFAULT_MENU_ITEMS);
}

function Menu() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [addedItems, setAddedItems] = useState([]);
  const [adminItems, setAdminItems] = useState(getAdminItems);
  const timersRef = useRef({});

  useEffect(() => {
    const timerIds = timersRef.current;

    const updateMenu = () => {
      setAdminItems(getAdminItems());
    };

    window.addEventListener("storage", updateMenu);
    window.addEventListener("menuUpdated", updateMenu);

    return () => {
      window.removeEventListener("storage", updateMenu);
      window.removeEventListener("menuUpdated", updateMenu);
      Object.values(timerIds).forEach(clearTimeout);
    };
  }, []);

  const items = adminItems.filter(
    (item) =>
      String(item.status || "").trim().toLowerCase() === "available"
  );

  const categories = [
    "All",
    ...new Set(items.map((item) => item.category).filter(Boolean)),
  ];

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "All";

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter(
          (item) => item.category === activeCategory
        );

  const addToCart = (item) => {
    const itemKey = getCartItemKey(item);
    const savedCart = readStorage(STORAGE_KEYS.CART, []);
    const cart = savedCart.map((cartItem) => ({ ...cartItem }));

    const existingItem = cart.find(
      (cartItem) => getCartItemKey(cartItem) === itemKey
    );

    if (existingItem) {
      existingItem.quantity =
        Number(existingItem.quantity || existingItem.qty || 0) + 1;
      existingItem.price = item.price;
    } else {
      cart.push({
        ...item,
        quantity: 1,
      });
    }

    if (writeStorage(STORAGE_KEYS.CART, cart, "cartUpdated")) {
      setAddedItems((prev) =>
        prev.includes(itemKey) ? prev : [...prev, itemKey]
      );

      clearTimeout(timersRef.current[itemKey]);
      timersRef.current[itemKey] = setTimeout(() => {
        setAddedItems((prev) => prev.filter((key) => key !== itemKey));
      }, 1200);
    } else {
      alert("Unable to add item. Please check your browser storage.");
    }
  };

  return (
    <div className="min-h-screen bg-[#101719]">
      <Navbar />

      <section className="px-4 py-10 sm:px-6 sm:py-14 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#29C7BD] sm:text-sm">
              Discover Our Food
            </p>

            <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Our Menu
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-sm text-gray-400 sm:mt-4 sm:text-base">
              Explore our delicious collection of food and beverages.
            </p>
          </div>

          {items.length > 0 && (
            <div className="mt-7 flex flex-wrap justify-center gap-2 sm:mt-10 sm:gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:px-5 sm:py-3 sm:text-sm ${
                    activeCategory === category
                      ? "bg-[#0B8787] text-white"
                      : "border border-white/10 bg-[#1B2528] text-gray-300 hover:border-[#29C7BD] hover:text-[#29C7BD]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          {filteredItems.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="group overflow-hidden rounded-2xl border border-white/5 bg-[#1B2528] transition duration-300 hover:-translate-y-1 hover:border-[#29C7BD]/40"
                >
                  <div className="relative h-52 overflow-hidden bg-[#142124] sm:h-56">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-[#183537] to-[#101719]">
                        <UtensilsCrossed
                          size={48}
                          className="text-[#29C7BD]/60"
                        />
                      </div>
                    )}

                    <span className="absolute left-3 top-3 rounded-full bg-[#101719]/90 px-3 py-1.5 text-xs font-semibold text-[#29C7BD]">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {item.name}
                    </h3>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <p className="text-xl font-bold text-[#29C7BD]">
                        ₹{item.price}
                      </p>

                      <button
                        onClick={() => addToCart(item)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0B8787] px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-[#29C7BD]"
                      >
                        {addedItems.includes(getCartItemKey(item)) ? (
                          <>
                            <Check size={16} />
                            Added
                          </>
                        ) : (
                          <>
                            <Plus size={16} />
                            Add to Cart
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-white/10 bg-[#1B2528] px-5 py-16 text-center">
              <UtensilsCrossed
                size={44}
                className="mx-auto text-[#29C7BD]"
              />
              <h3 className="mt-5 text-xl font-bold text-white">
                Menu Coming Soon
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-gray-400">
                Our delicious menu is being prepared. Please check back soon!
              </p>
            </div>
          )}

          <div className="mt-10 text-center">
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 rounded-lg border border-[#29C7BD] px-6 py-3 font-semibold text-[#29C7BD] transition hover:bg-[#0B8787] hover:text-white"
            >
              View Cart
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Menu;
