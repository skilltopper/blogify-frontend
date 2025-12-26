import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BlogCard from "./BlogCard";
import SkeletonCard from "./SkeletonCard";
import axiosInstance from "../api/axios";

// Utility to strip HTML tags from blog content
const stripHtml = (html) => {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent || div.innerText || "";
};

const LatestPosts = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLatestBlogs = async () => {
      try {
        setLoading(true);

        const res = await axiosInstance.get("/blog/get");
        const result = await res.data;

        if (!result.success) {
          throw new Error(result.message || "Failed to fetch blogs");
        }

        // Sort by latest & take only 6
        const latestBlogs = result.data
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 6);

        setBlogs(latestBlogs);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLatestBlogs();
  }, []);

  return (
    <section className="relative bg-slate-50 dark:bg-slate-950">
      {/* Top divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-slate-200 dark:bg-slate-800" />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-24">

        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Latest Blogs
          </h2>

          <Link
            to="/blogs"
            className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            View all
          </Link>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="text-center text-red-500">{error}</p>
        )}

        {/* Empty State */}
        {!loading && !error && blogs.length === 0 && (
          <div className="mx-auto max-w-lg rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
              📝
            </div>

            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              No blogs yet
            </h3>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              We’re just getting started! New articles and study guides will be
              published here very soon.
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/blogs"
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
              >
                Explore Blogs
              </Link>

              <Link
                to="/"
                className="text-sm font-medium text-slate-600 hover:underline dark:text-slate-400"
              >
                Go back home
              </Link>
            </div>
          </div>
        )}

        {/* Blogs */}
        {!loading && !error && blogs.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => {
              const cleanContent = stripHtml(blog.content).slice(0, 120); // 120 chars excerpt
              return <BlogCard key={blog._id} blog={{ ...blog, content: cleanContent + "..." }} />;
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default LatestPosts;
