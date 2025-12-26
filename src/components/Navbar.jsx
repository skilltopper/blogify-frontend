import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiSun,
  FiMoon,
  FiUser,
  FiMenu,
  FiLogOut,
} from "react-icons/fi";
import axiosInstance from "../api/axios";

/* ================= CONSTANTS ================= */
const DEFAULT_AVATAR =
  "./profile.png";

/* ================= HELPERS ================= */
const getStoredUser = () => {
  try {
    const user = localStorage.getItem("blogify-user");
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

/* ================= COMPONENT ================= */
const Navbar = () => {
  const navigate = useNavigate();

  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  const isAuthenticated = Boolean(user);

  /* ========== LOAD THEME + USER ========== */
  useEffect(() => {
    // Theme
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");

    // User
    setUser(getStoredUser());
  }, []);

  /* ========== SYNC AUTH CHANGES ========== */
  useEffect(() => {
    const syncAuth = () => {
      setUser(getStoredUser());
    };

    window.addEventListener("auth-change", syncAuth);
    return () => window.removeEventListener("auth-change", syncAuth);
  }, []);

  /* ========== TOGGLE THEME ========== */
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  /* ========== LOGOUT ========== */
  const handleLogout = async () => {
    try {
      await axiosInstance.post("/user/logout");
    } catch (err) {
      console.error(err);
    } finally {
      localStorage.removeItem("blogify-user");
      window.dispatchEvent(new Event("auth-change"));
      navigate("/login");
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">

        {/* ================= LOGO ================= */}
        <Link
          to="/"
          className="text-xl font-extrabold tracking-tight text-indigo-600 dark:text-indigo-400"
        >
          Blogify
        </Link>

        {/* ================= DESKTOP LINKS ================= */}
        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/blogs">Blogs</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="flex items-center gap-4">

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full p-2 transition hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {theme === "light" ? (
              <FiMoon className="h-5 w-5 text-slate-700 dark:text-slate-300" />
            ) : (
              <FiSun className="h-5 w-5 text-slate-200" />
            )}
          </button>

          {/* Auth Section */}
          {isAuthenticated ? (
            <div className="relative group">

              {/* Avatar */}
              <button className="flex items-center gap-2 rounded-full border border-slate-200 p-1 dark:border-slate-700">
                <img
                  src={
                    user?.profile ||
                    DEFAULT_AVATAR
                  }
                  alt={user?.name}
                  className="h-9 w-9 rounded-full object-cover"
                />
              </button>

              {/* Dropdown */}
              <div className="invisible absolute right-0 mt-3 w-48 rounded-xl bg-white shadow-lg opacity-0 transition-all group-hover:visible group-hover:opacity-100 dark:bg-slate-800">
                <div className="px-4 py-3 border-b dark:border-slate-700">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {user?.name}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {user?.email}
                  </p>
                </div>

                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 px-4 py-3 text-sm dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  <FiUser /> Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                >
                  <FiLogOut /> Logout
                </button>
              </div>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              Join Blogify
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden rounded-md p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <FiMenu className="h-6 w-6 text-slate-700 dark:text-slate-200" />
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 md:hidden">
          <div className="flex flex-col gap-4 px-4 py-4">
            <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
            <NavLink to="/blogs" onClick={() => setMenuOpen(false)}>Blogs</NavLink>
            <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
            <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

/* ================= NAV LINK ================= */
const NavLink = ({ to, children, ...props }) => (
  <Link
    to={to}
    {...props}
    className="text-sm font-medium text-slate-700 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
  >
    {children}
  </Link>
);

export default Navbar;
