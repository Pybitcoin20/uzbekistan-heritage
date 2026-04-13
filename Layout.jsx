import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

const links = [
  { to: "/", key: "home" },
  { to: "/map", key: "map" },
  { to: "/locations", key: "locations" },
  { to: "/plov", key: "plov" },
  { to: "/bookings", key: "bookings" }
];

export default function Layout({ children }) {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-night text-mist">
      <header className="border-b border-azure/20 bg-night/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-xl font-semibold text-silk">
            Uzbekistan Heritage
          </Link>
          <nav className="hidden gap-4 text-sm md:flex">
            {links.map((link) => (
              <NavLink
                key={link.key}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-full px-3 py-1 transition ${
                    isActive ? "bg-azure text-white" : "text-mist/70 hover:text-white"
                  }`
                }
              >
                {t(`nav.${link.key}`)}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3 text-sm">
            <span className="rounded-full bg-silk/20 px-3 py-1 text-silk">Premium</span>
            <button className="rounded-full border border-azure/30 px-3 py-1 text-mist/80 hover:text-white">
              Sign In
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
