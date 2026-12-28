import { useEffect, useState } from "react";
import {
  MessageSquare,
  Star,
  Search,
  UserRound,
  CalendarDays,
  Trash2,
} from "lucide-react";
import {
  STORAGE_KEYS,
  formatDisplayDate,
  readStorage,
  writeStorage,
} from "../../utils/restaurantData";

function Reviews() {
  const [reviews, setReviews] = useState(() =>
    readStorage(STORAGE_KEYS.REVIEWS, [])
  );
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("All");

  useEffect(() => {
    const loadReviews = () => {
      setReviews(readStorage(STORAGE_KEYS.REVIEWS, []));
    };

    window.addEventListener("focus", loadReviews);
    window.addEventListener("storage", loadReviews);
    window.addEventListener("reviewsUpdated", loadReviews);

    return () => {
      window.removeEventListener("focus", loadReviews);
      window.removeEventListener("storage", loadReviews);
      window.removeEventListener("reviewsUpdated", loadReviews);
    };
  }, []);

  const deleteReview = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmDelete) return;

    const updatedReviews = reviews.filter(
      (review) => String(review.id) !== String(id)
    );

    writeStorage(STORAGE_KEYS.REVIEWS, updatedReviews, "reviewsUpdated");
    setReviews(updatedReviews);
  };

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.name?.toLowerCase().includes(search.toLowerCase()) ||
      review.email?.toLowerCase().includes(search.toLowerCase()) ||
      review.review?.toLowerCase().includes(search.toLowerCase());

    const matchesRating =
      ratingFilter === "All" ||
      Number(review.rating) === Number(ratingFilter);

    return matchesSearch && matchesRating;
  });

  const averageRating = reviews.length
    ? (
        reviews.reduce(
          (total, review) => total + Number(review.rating || 0),
          0
        ) / reviews.length
      ).toFixed(1)
    : "0.0";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Customer Reviews</h2>
        <p className="mt-1 text-sm text-gray-400">
          View and manage feedback submitted by your customers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/5 bg-[#1B2528] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Reviews</p>
              <h2 className="mt-2 text-3xl font-bold text-white">
                {reviews.length}
              </h2>
            </div>

            <div className="rounded-xl bg-[#0B8787]/15 p-3 text-[#29C7BD]">
              <MessageSquare size={25} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/5 bg-[#1B2528] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Average Rating</p>
              <h2 className="mt-2 text-3xl font-bold text-white">
                {averageRating}
                <span className="ml-1 text-lg text-gray-400">/ 5</span>
              </h2>
            </div>

            <div className="rounded-xl bg-yellow-500/10 p-3 text-yellow-400">
              <Star size={25} fill="currentColor" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer or review..."
            className="w-full rounded-xl border border-white/10 bg-[#1B2528] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-[#0B8787]"
          />
        </div>

        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#1B2528] px-4 py-3 text-sm text-white outline-none focus:border-[#0B8787]"
        >
          <option value="All">All Ratings</option>
          <option value="5">5 Stars</option>
          <option value="4">4 Stars</option>
          <option value="3">3 Stars</option>
          <option value="2">2 Stars</option>
          <option value="1">1 Star</option>
        </select>
      </div>

      {filteredReviews.length === 0 ? (
        <div className="rounded-2xl border border-white/5 bg-[#1B2528] px-5 py-16 text-center">
          <MessageSquare
            size={42}
            className="mx-auto mb-4 text-gray-500"
          />

          <h3 className="text-lg font-semibold text-white">
            No Reviews Found
          </h3>

          <p className="mt-2 text-sm text-gray-400">
            {reviews.length === 0
              ? "Customer reviews will appear here."
              : "Try changing your search or rating filter."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="rounded-2xl border border-white/5 bg-[#1B2528] p-5"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B8787]/20 text-[#29C7BD]">
                    <UserRound size={21} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-semibold text-white">
                      {review.name || "Customer"}
                    </h3>

                    <p className="break-all text-sm text-gray-400">
                      {review.email || "No email"}
                    </p>

                    <div className="mt-2 flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={16}
                          className={
                            star <= Number(review.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-600"
                          }
                        />
                      ))}

                      <span className="ml-1 text-sm text-gray-400">
                        {review.rating}/5
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <CalendarDays size={15} />
                    {formatDisplayDate(review.date)}
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteReview(review.id)}
                    aria-label="Delete review"
                    className="rounded-lg p-2 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-[#253336] p-4">
                <p className="text-sm leading-6 text-gray-300">
                  {review.review}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Reviews;