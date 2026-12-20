import React from "react";
import { Link } from "react-router-dom";

const SOCIALS = [
  {
    name: "Twitter",
    href: "https://twitter.com",
    path: "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z",
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    path: "M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z",
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    path: "M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z",
  },
];

const SHOP_LINKS = [
  { label: "All Books", to: "/all-books" },
  { label: "Cart", to: "/cart" },
  { label: "Favourites", to: "/profile" },
  { label: "My Orders", to: "/profile/orderHistory" },
];

const COMPANY_LINKS = [
  { label: "About Us", to: "/about-us" },
  // { label: "Contact", to: "/contact" },
  // { label: "Privacy Policy", to: "/privacy" },
  // { label: "Terms of Service", to: "/terms" },
];

const linkClass =
  "text-zinc-400 transition hover:text-yellow-500 focus:outline-none focus-visible:text-yellow-500";

function Footer() {
  return (
    <footer className="mt-12 border-t border-zinc-800 bg-zinc-900 text-zinc-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div className="text-center sm:text-left lg:col-span-2">
          <Link to="/" className="text-2xl font-bold text-yellow-500">
            📚 BookHeaven
          </Link>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-zinc-400 sm:mx-0">
            Your cozy corner for stories, knowledge and everything in between.
            Discover new releases, timeless classics and hidden gems, all
            delivered to your door.
          </p>

          <div className="mt-5 flex justify-center gap-3 sm:justify-start">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-zinc-300 transition hover:bg-yellow-500 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  className="fill-current"
                  aria-hidden="true"
                >
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Shop */}
        <nav aria-label="Shop" className="text-center sm:text-left">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-yellow-500">
            Shop
          </h3>
          <ul className="space-y-2 text-sm">
            {SHOP_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Company */}
        <nav aria-label="Company" className="text-center sm:text-left">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-yellow-500">
            Company
          </h3>
          <ul className="space-y-2 text-sm">
            {COMPANY_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} BookHeaven. All rights reserved.
          </p>
          <p>Made with ❤️ for book lovers</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
