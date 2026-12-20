import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    src: "https://images.pexels.com/photos/3952090/pexels-photo-3952090.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Stack of books on a table",
    caption: "Timeless Classics",
  },
  {
    src: "https://images.pexels.com/photos/4861363/pexels-photo-4861363.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Open book with warm light",
    caption: "Modern Bestsellers",
  },
  {
    src: "https://images.pexels.com/photos/4865737/pexels-photo-4865737.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Bookshelf full of books",
    caption: "Hidden Gems",
  },
];

const stats = [
  { value: "10K+", label: "Titles" },
  { value: "50K+", label: "Readers" },
  { value: "4.9★", label: "Rating" },
];

function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setCurrent((i) => (i + 1) % slides.length),
    []
  );
  const prev = () =>
    setCurrent((i) => (i - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 3500);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-white to-yellow-100">
      {/* Decorative blurred blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-yellow-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-amber-400/20 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 py-12 md:min-h-[75vh] md:flex-row md:py-0 lg:px-8">
        {/* Left: Text */}
        <div className="flex w-full flex-col items-center text-center md:w-1/2 md:items-start md:text-left">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-yellow-100 px-4 py-1 text-sm font-medium text-yellow-700 ring-1 ring-yellow-300">
            📚 New arrivals every week
          </span>

          <h1 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Discover Your{" "}
            <span className="bg-gradient-to-r from-yellow-500 to-amber-600 bg-clip-text text-transparent">
              Next Read
            </span>
          </h1>

          <p className="mt-5 max-w-md text-base text-gray-600 sm:text-lg">
            Thousands of titles, from timeless classics to modern bestsellers.
            Shop easily, read endlessly, and let stories unfold.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <Link
              to="/all-books"
              className="rounded-full bg-yellow-500 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-yellow-500/30 transition hover:-translate-y-0.5 hover:bg-yellow-600 sm:text-lg"
            >
              Discover Books
            </Link>
            {/* <Link
              to="/categories"
              className="rounded-full border border-yellow-500 px-8 py-3 text-base font-semibold text-yellow-600 transition hover:bg-yellow-50 sm:text-lg"
            >
              Browse Categories
            </Link> */}
          </div>

          {/* Stats */}
          <dl className="mt-10 flex gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-2xl font-bold text-gray-900">{s.value}</dt>
                <dd className="text-sm text-gray-500">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: Carousel */}
        <div className="flex w-full items-center justify-center md:w-1/2">
          <div
            className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Offset frame for depth */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-yellow-400/40" />

            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${current * 100}%)` }}
              >
                {slides.map((s) => (
                  <div key={s.src} className="relative w-full flex-shrink-0">
                    <img
                      src={s.src}
                      alt={s.alt}
                      className="h-72 w-full object-cover sm:h-96"
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                      <p className="text-lg font-semibold text-white">
                        {s.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Arrows */}
              <button
                onClick={prev}
                aria-label="Previous slide"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-gray-800 shadow transition hover:bg-white"
              >
                ‹
              </button>
              <button
                onClick={next}
                aria-label="Next slide"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-gray-800 shadow transition hover:bg-white"
              >
                ›
              </button>

              {/* Dots */}
              <div className="absolute bottom-3 right-4 flex gap-2">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      i === current ? "w-6 bg-yellow-400" : "w-2 bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
