import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import BookCard from "../BookCard/BookCard";

const API_URL = "https://bookstore-z1t8.onrender.com/api/v1/get-recent-books";

// Placeholder card shown while data loads (layout matches the real grid, so no layout shift)
const SkeletonCard = () => (
  <div className="animate-pulse rounded-xl bg-zinc-800/60 p-4">
    <div className="aspect-[3/4] w-full rounded-lg bg-zinc-700/60" />
    <div className="mt-4 h-4 w-3/4 rounded bg-zinc-700/60" />
    <div className="mt-2 h-3 w-1/2 rounded bg-zinc-700/60" />
    <div className="mt-3 h-4 w-1/4 rounded bg-zinc-700/60" />
  </div>
);

const RecentlyAdded = () => {
  const [books, setBooks] = useState(null); // null = loading
  const [error, setError] = useState(false);

  const fetchBooks = useCallback(async (signal) => {
    try {
      setError(false);
      setBooks(null);
      const { data } = await axios.get(API_URL, { signal });
      setBooks(data?.data ?? []);
    } catch (err) {
      if (axios.isCancel(err)) return; // component unmounted, ignore
      setError(true);
      setBooks([]);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchBooks(controller.signal);
    return () => controller.abort(); // avoids state updates after unmount
  }, [fetchBooks]);

  const isLoading = books === null;

  return (
    <section
      className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      aria-labelledby="recent-books-heading"
    >
      {/* Header */}
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="text-center sm:text-left">
          <h2
            id="recent-books-heading"
            className="text-2xl font-semibold tracking-tight text-yellow-500 sm:text-3xl"
          >
            Recently Added Books
          </h2>
          <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-yellow-500 sm:mx-0" />
          <p className="mt-2 text-sm text-zinc-400">
            Fresh arrivals picked just for you
          </p>
        </div>

        <Link
          to="/all-books"
          className="rounded-full border border-yellow-500/60 px-4 py-1.5 text-sm font-medium text-yellow-500 transition hover:bg-yellow-500 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
        >
          View all →
        </Link>
      </div>

      {/* Error state */}
      {error && (
        <div
          role="alert"
          className="my-10 flex flex-col items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center"
        >
          <p className="text-zinc-200">
            Couldn't load books. The server may be waking up, so please try again.
          </p>
          <button
            onClick={() => fetchBooks()}
            className="rounded-lg bg-yellow-500 px-5 py-2 font-medium text-zinc-900 transition hover:bg-yellow-400"
          >
            Retry
          </button>
        </div>
      )}

      {/* Empty state */}
      {!isLoading && !error && books.length === 0 && (
        <p className="my-10 text-center text-zinc-400">
          No books added recently. Check back soon!
        </p>
      )}

      {/* Grid */}
      {!error && (isLoading || books.length > 0) && (
        <div
          className="my-6 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6"
          aria-busy={isLoading}
        >
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : books.map((item, i) => (
                <div
                  key={item._id ?? i}
                  className="transition duration-300 hover:-translate-y-1"
                >
                  <BookCard data={item} />
                </div>
              ))}
        </div>
      )}
    </section>
  );
};

export default RecentlyAdded;
