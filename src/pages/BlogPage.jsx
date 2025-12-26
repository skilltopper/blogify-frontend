import { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard";
import SkeletonCard from "../components/SkeletonCard";
import axiosInstance from "../api/axios";

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest"); // newest / oldest

  // Fetch all blogs
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
     const res = await axiosInstance.get("/blog/get");
        const result = await res.data;

        if (!result.success) {
          throw new Error(result.message || "Failed to fetch blogs");
        }

        setBlogs(result.data);
        setFilteredBlogs(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Filter & search whenever search or sort changes
  useEffect(() => {
    let temp = [...blogs];

    // Search
    if (search) {
      temp = temp.filter(
        (blog) =>
          blog.title.toLowerCase().includes(search.toLowerCase()) ||
          blog.content.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Sort
    temp.sort((a, b) => {
      if (sort === "newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      } else {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
    });

    setFilteredBlogs(temp);
  }, [search, sort, blogs]);

  return (
    <section className="bg-slate-50 dark:bg-slate-950 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
        {/* Header */}
        <h1 className="mb-8 text-3xl font-extrabold text-slate-900 dark:text-white">
          All Blogs
        </h1>

        {/* Search & Sort */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="text"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full max-w-xs rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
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

        {/* Empty */}
        {!loading && !error && filteredBlogs.length === 0 && (
          <div className="mx-auto max-w-lg rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
              📰
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              No blogs found
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Try adjusting your search or filters to find blogs.
            </p>
          </div>
        )}

        {/* Blogs */}
        {!loading && !error && filteredBlogs.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogPage;
