import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import SkeletonCard from "../components/SkeletonCard";
import axiosInstance from "../api/axios";
import { normalizeQuillHtml } from "../utils/normalizeQuillHtml.js";

const SingleBlogPage = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get(`/blog/get/${id}`);
        const data = await res.data;

        if (!data.success || !data.data) {
          throw new Error(data.message || "Blog not found");
        }

        setBlog(data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return (
      <div className="px-4 py-20">
        <SkeletonCard />
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-4xl">
          📝
        </div>
        <h2 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">
          {error || "Oops! Blog not found"}
        </h2>
        <p className="mb-6 text-slate-600 dark:text-slate-400 max-w-md">
          The blog you are looking for may have been removed or the URL is invalid.
          Please try again or explore other articles.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <Link
            to="/blogs"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-white font-medium hover:bg-indigo-700 transition"
          >
            View All Blogs
          </Link>
          <Link
            to="/"
            className="text-slate-600 dark:text-slate-400 hover:underline"
          >
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="bg-slate-50 dark:bg-slate-900 min-h-screen transition-colors duration-300">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:py-24">
        {/* Featured Image */}
        {blog.featuredImage?.url && (
          <img
            src={blog.featuredImage.url}
            alt={blog.title}
            className="mb-10 w-full rounded-2xl object-cover shadow-lg dark:shadow-black/50 transition-shadow duration-300"
          />
        )}

        {/* Title */}
        <h1 className="mb-6 text-4xl font-extrabold text-slate-900 dark:text-white leading-tight break-words">
          {blog.title}
        </h1>

        {/* Author + Date */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              {blog.userId?.name}
            </span>
            <span className="text-slate-400 dark:text-slate-500">•</span>
            <span className="text-slate-500 dark:text-slate-400">
              {new Date(blog.createdAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
          <div className="text-slate-500 dark:text-slate-400 text-sm">
            {blog.content.replace(/<(.|\n)*?>/g, "").length} characters
          </div>
        </div>

        {/* Blog Content */}
<div
  className="
    blog-content
    text-slate-800 dark:text-slate-100
    leading-relaxed
  "
  dangerouslySetInnerHTML={{
    __html: normalizeQuillHtml(blog.content),
  }}
/>


        {/* Back to Blogs */}
        <div className="mt-12">
          <Link
            to="/blogs"
            className="inline-block text-indigo-600 hover:underline dark:text-indigo-400 transition-colors duration-300"
          >
            ← Back to Blogs
          </Link>
        </div>
      </div>
    </article>
  );
};

export default SingleBlogPage;
