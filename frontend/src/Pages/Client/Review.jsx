
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Star,
  MessageSquare,
  Trash2,
  CalendarDays,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import Navbar from "../../components/Client/Navbar";
import Footer from "../../components/Client/Footer";
import {
  STORAGE_KEYS,
  formatDisplayDate,
  generateId,
  readStorage,
  writeStorage,
} from "../../utils/restaurantData";

function filterCustomerReviews(reviews, customer) {
  const email = customer.email?.trim().toLowerCase();
  if (!email) return [];

  return reviews.filter(
    (item) =>
      (customer.id && item.customerId === customer.id) ||
      item.email?.trim().toLowerCase() === email
  );
}

function Review() {
  const [customer, setCustomer] = useState(() =>
    readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {})
  );

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [myReviews, setMyReviews] = useState(() =>
    filterCustomerReviews(
      readStorage(STORAGE_KEYS.REVIEWS, []),
      readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {})
    )
  );

  useEffect(() => {
    const loadReviews = () => {
      const currentCustomer = readStorage(STORAGE_KEYS.CUSTOMER_AUTH, {});
      setCustomer(currentCustomer);
      setMyReviews(
        filterCustomerReviews(
          readStorage(STORAGE_KEYS.REVIEWS, []),
          currentCustomer
        )
      );
    };

    window.addEventListener("storage", loadReviews);
    window.addEventListener("reviewsUpdated", loadReviews);
    window.addEventListener("customerAuthUpdated", loadReviews);

    return () => {
      window.removeEventListener("storage", loadReviews);
      window.removeEventListener("reviewsUpdated", loadReviews);
      window.removeEventListener("customerAuthUpdated", loadReviews);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!customer.email || rating === 0 || !review.trim()) return;

    const reviews = readStorage(STORAGE_KEYS.REVIEWS, []);

    const newReview = {
      id: generateId(),
      customerId: customer.id || null,
      name: customer.name || "Customer",
      email: customer.email.trim().toLowerCase(),
      rating,
      review: review.trim(),
      date: new Date().toISOString(),
    };

    const updatedReviews = [...reviews, newReview];

    writeStorage(STORAGE_KEYS.REVIEWS, updatedReviews, "reviewsUpdated");
    setMyReviews((prev) => [...prev, newReview]);

    setRating(0);
    setReview("");
    setSubmitted(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmDelete) return;

    const reviews = readStorage(STORAGE_KEYS.REVIEWS, []);
    const updatedReviews = reviews.filter(
      (item) => String(item.id) !== String(id)
    );

    writeStorage(STORAGE_KEYS.REVIEWS, updatedReviews, "reviewsUpdated");
    setMyReviews((prev) =>
      prev.filter((item) => String(item.id) !== String(id))
    );
  };

  return (
    <div className="min-h-screen bg-[#101719] text-white">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="mb-8">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Reviews & Feedback
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Share your experience and help us serve you better.
          </p>
        </div>

        {!customer.email ? (
          <div className="rounded-2xl border border-white/10 bg-[#1B2528] px-6 py-16 text-center">
            <MessageSquare
              size={48}
              className="mx-auto mb-4 text-[#29C7BD]"
            />

            <h2 className="text-xl font-semibold">
              Please Login First
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm text-gray-400">
              Login to your account to submit and manage your restaurant reviews.
            </p>

            <Link
              to="/login"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B8787] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#29C7BD] hover:text-[#101719]"
            >
              Login Now
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <section>
            <div className="mb-5">
              <h2 className="text-lg font-semibold">Write a Review</h2>
              <p className="mt-1 text-sm text-gray-400">
                Tell us about your dining experience.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/10 bg-[#1B2528] p-5 sm:p-7"
            >
              <div className="mb-7 text-center">
                <MessageSquare
                  size={40}
                  className="mx-auto mb-4 text-[#29C7BD]"
                />

                <h3 className="text-lg font-semibold">
                  How was your experience?
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  Select your overall rating
                </p>

                <div className="mt-5 flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => {
                        setRating(star);
                        setSubmitted(false);
                      }}
                      aria-label={`Rate ${star} stars`}
                      className="transition hover:scale-110"
                    >
                      <Star
                        size={32}
                        fill={star <= rating ? "#29C7BD" : "transparent"}
                        className={
                          star <= rating
                            ? "text-[#29C7BD]"
                            : "text-gray-500"
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-text"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Your Review
                </label>

                <textarea
                  id="review-text"
                  value={review}
                  onChange={(e) => {
                    setReview(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Write about your food and dining experience..."
                  rows={5}
                  required
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#101719] p-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-[#29C7BD]"
                />
              </div>

              {submitted && (
                <p className="mt-4 text-sm text-[#29C7BD]">
                  Review submitted successfully!
                </p>
              )}

              <button
                type="submit"
                disabled={rating === 0 || !review.trim()}
                className="mt-6 w-full rounded-xl bg-[#0B8787] py-3.5 text-sm font-semibold transition hover:bg-[#29C7BD] hover:text-[#101719] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Submit Review
              </button>
            </form>
          </section>

          <section>
            <div className="mb-5">
              <h2 className="text-lg font-semibold">
                My Submitted Reviews
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                View your feedback and previous experiences.
              </p>
            </div>

            <div className="space-y-4">
              {myReviews.length > 0 ? (
                myReviews
                  .slice()
                  .reverse()
                  .map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-white/10 bg-[#1B2528] p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold">
                            {item.name}
                          </h3>

                          <div className="mt-2 flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                size={15}
                                fill={
                                  star <= item.rating
                                    ? "#29C7BD"
                                    : "transparent"
                                }
                                className={
                                  star <= item.rating
                                    ? "text-[#29C7BD]"
                                    : "text-gray-600"
                                }
                              />
                            ))}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          aria-label="Delete review"
                          className="rounded-lg p-2 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <p className="mt-4 text-sm leading-6 text-gray-300">
                        {item.review}
                      </p>

                      <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-xs text-gray-500">
                        <CalendarDays size={14} />
                        {formatDisplayDate(item.date)}
                      </div>
                    </div>
                  ))
              ) : (
                <div className="rounded-2xl border border-dashed border-white/10 bg-[#1B2528] px-5 py-12 text-center">
                  <MessageCircle
                    size={38}
                    className="mx-auto mb-4 text-gray-500"
                  />

                  <h3 className="font-semibold">
                    No Reviews Yet
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    Your submitted reviews will appear here.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Review;
