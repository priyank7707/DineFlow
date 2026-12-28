
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Utensils,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import {
  DEFAULT_CATEGORIES,
  STORAGE_KEYS,
  generateId,
  readSeededStorage,
  writeStorage,
} from "../../utils/restaurantData";

function Categories() {
  const [categories, setCategories] = useState(() =>
    readSeededStorage(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES)
  );
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const loadCategories = () => {
      setCategories(
        readSeededStorage(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES)
      );
    };

    window.addEventListener("storage", loadCategories);
    window.addEventListener("categoriesUpdated", loadCategories);

    return () => {
      window.removeEventListener("storage", loadCategories);
      window.removeEventListener("categoriesUpdated", loadCategories);
    };
  }, []);

  const saveCategories = (updatedCategories) => {
    writeStorage(
      STORAGE_KEYS.CATEGORIES,
      updatedCategories,
      "categoriesUpdated"
    );
    setCategories(updatedCategories);
  };

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = categoryName.trim();

    if (!trimmedName) return;

    const alreadyExists = categories.some(
      (category) =>
        category.name.toLowerCase() === trimmedName.toLowerCase() &&
        category.id !== editingId
    );

    if (alreadyExists) {
      alert("Category already exists.");
      return;
    }

    if (editingId !== null) {
      saveCategories(
        categories.map((category) =>
          category.id === editingId
            ? { ...category, name: trimmedName }
            : category
        )
      );
    } else {
      saveCategories([
        ...categories,
        { id: generateId(), name: trimmedName },
      ]);
    }

    closeForm();
  };

  const handleEdit = (category) => {
    setCategoryName(category.name);
    setEditingId(category.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      saveCategories(categories.filter((category) => category.id !== id));
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setCategoryName("");
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Category Management
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Organize and manage your restaurant food categories.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#0B8787] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#096f6f]"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-white/5 bg-[#1B2528] p-5">
          <p className="text-sm text-gray-400">Total Categories</p>
          <h3 className="mt-3 text-3xl font-bold text-white">
            {categories.length}
          </h3>
          <div className="mt-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B8787]/20 text-[#29C7BD]">
            <Utensils size={22} />
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1B2528]">
        <div className="flex flex-col gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold text-white">
            All Categories
          </h3>

          <div className="relative w-full sm:w-64">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search categories..."
              className="w-full rounded-xl border border-white/10 bg-[#101719] py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-[#29C7BD]"
            />
          </div>
        </div>

        {filteredCategories.length > 0 ? (
          <div className="divide-y divide-white/5">
            {filteredCategories.map((category) => (
              <div
                key={category.id}
                className="flex items-center justify-between gap-4 p-5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B8787]/20 text-[#29C7BD]">
                    <Utensils size={21} />
                  </div>
                  <p className="truncate font-medium text-white">
                    {category.name}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    onClick={() => handleEdit(category)}
                    aria-label="Edit category"
                    className="rounded-lg p-2 text-gray-400 transition hover:bg-[#0B8787]/20 hover:text-[#29C7BD]"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => handleDelete(category.id)}
                    aria-label="Delete category"
                    className="rounded-lg p-2 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center px-5 py-14 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#0B8787]/20 text-[#29C7BD]">
              <Utensils size={28} />
            </div>

            <h4 className="font-semibold text-white">
              {search ? "No Categories Found" : "No Categories Yet"}
            </h4>

            <p className="mt-2 max-w-sm text-sm text-gray-400">
              {search
                ? "Try searching with a different category name."
                : "Add your first food category to organize your restaurant menu."}
            </p>
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/70 p-4">
          <div className="mx-auto my-4 w-full max-w-md rounded-2xl border border-white/10 bg-[#1B2528] p-6 sm:my-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                {editingId !== null ? "Edit Category" : "Add Category"}
              </h3>

              <button
                onClick={closeForm}
                className="text-gray-400 transition hover:text-white"
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Category Name
              </label>

              <input
                autoFocus
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="Enter category name"
                className="w-full rounded-xl border border-white/10 bg-[#101719] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-[#29C7BD]"
              />

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={!categoryName.trim()}
                  className="rounded-xl bg-[#0B8787] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#096f6f] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {editingId !== null ? "Save Changes" : "Add Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Categories;
