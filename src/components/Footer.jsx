import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-100 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
              Blogify
            </h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Helping students learn smarter with study guidance, career
              insights, and real-world knowledge.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400">
                  Blogs
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-600 hover:text-indigo-600 dark:text-slate-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Resources
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="text-slate-600 dark:text-slate-400">
                Study Guides
              </li>
              <li className="text-slate-600 dark:text-slate-400">
                Scholarships
              </li>
              <li className="text-slate-600 dark:text-slate-400">
                Career Advice
              </li>
              <li className="text-slate-600 dark:text-slate-400">
                Tech Awareness
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Follow Us
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="text-slate-600 dark:text-slate-400">
                LinkedIn
              </li>
              <li className="text-slate-600 dark:text-slate-400">
                Twitter / X
              </li>
              <li className="text-slate-600 dark:text-slate-400">
                Instagram
              </li>
              <li className="text-slate-600 dark:text-slate-400">
                Facebook
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-slate-200 dark:bg-slate-800" />

        {/* Bottom */}
        <p className="text-center text-sm text-slate-600 dark:text-slate-400">
          © {new Date().getFullYear()} Blogify . All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
