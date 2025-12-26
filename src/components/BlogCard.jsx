import { Link } from "react-router-dom";

// Utility to strip HTML tags
const stripHtml = (html) => {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent || div.innerText || "";
};

const BlogCard = ({ blog }) => {
  const excerpt = stripHtml(blog.content).slice(0, 120); // limit to 120 chars

  return (
    <Link
      to={`/blogs/${blog._id}`}
      className="group rounded-xl border border-slate-200 bg-white transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-800"
    >
      {/* Image */}
      <div className="overflow-hidden rounded-t-xl">
        {blog.featuredImage?.url && (
          <img
            src={blog.featuredImage.url}
            alt={blog.title}
            className="h-48 w-full object-cover transition group-hover:scale-105"
          />
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="line-clamp-2 text-lg font-semibold text-slate-900 dark:text-white">
          {blog.title}
        </h3>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
          {excerpt}...
        </p>

        <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{blog.userId?.name}</span>
          <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
