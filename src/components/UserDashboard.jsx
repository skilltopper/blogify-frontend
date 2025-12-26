import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";
import {
  FiEdit,
  FiTrash2,
  FiFileText,
  FiMail,
  FiLoader,
} from "react-icons/fi";
import { toast } from "react-toastify";
import getErrorMessage from "../utils/errorHandler";

const DEFAULT_BANNER = "./banner-background.jpg";
const DEFAULT_AVATAR = "./profile.png";

/* ================= UTIL ================= */
const stripHtml = (html) => {
  if (!html) return "";
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent || div.innerText || "";
};

const UserDashboard = ({ user }) => {
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  /* ================= FETCH POSTS ================= */
  const fetchMyPosts = async () => {
    try {
      setLoading(true);

      const { data } = await axiosInstance.get("/blog/user-posts");

      const sortedPosts = (data?.data || []).sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setPosts(sortedPosts);
    } catch (err) {
      handleBlockedUser(err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= BLOCKED USER HANDLER ================= */
  const handleBlockedUser = (err) => {
    if (err?.response?.status === 403) {
      toast.error(
        err.response.data?.message ||
          "Your account has been blocked by admin."
      );
      return;
    }

    toast.error(getErrorMessage(err));
  };

  /* ================= DELETE POST ================= */
  const handleDeletePost = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      setDeleteLoading(postId);
      await axiosInstance.delete(`/blog/delete/${postId}`);

      toast.success("Post deleted successfully");
      setPosts((prev) => prev.filter((p) => p._id !== postId));
    } catch (err) {
      handleBlockedUser(err);
    } finally {
      setDeleteLoading(null);
    }
  };

  useEffect(() => {
    fetchMyPosts();
  }, []);

  return (
    <section className="min-h-screen bg-slate-100 dark:bg-[#0F172B] py-10">
      {/* ================= COVER ================= */}
      <div className="relative h-72">
        <img
          src={user?.banner || DEFAULT_BANNER}
          alt="Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* ================= PROFILE ================= */}
      <div className="max-w-5xl mx-auto px-4">
        <div className="relative -mt-24 bg-white dark:bg-[#1D293D] rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <img
              src={user?.profile || DEFAULT_AVATAR}
              alt={user?.name}
              className="w-36 h-36 rounded-full border-4 border-white dark:border-slate-900 object-cover shadow-md"
            />

            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                {user?.name || "Unnamed User"}
              </h1>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 mt-3 text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-2 justify-center sm:justify-start">
                  <FiMail /> {user?.email}
                </span>

                <span className="hidden sm:block">•</span>

                <span className="px-3 py-1 text-xs rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-400 w-fit mx-auto sm:mx-0">
                  {user?.role === "admin" ? "Administrator" : "Author"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= POSTS ================= */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <FiFileText className="text-indigo-600 dark:text-indigo-400 text-xl" />
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                My Posts (Latest First)
              </h2>
            </div>

            <button
              onClick={() => navigate("/create-post")}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition"
            >
              + Create Post
            </button>
          </div>

          {/* ================= LOADING ================= */}
          {loading && (
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow animate-pulse"
                >
                  <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-2/3 mb-4" />
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full mb-2" />
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
                </div>
              ))}
            </div>
          )}

          {/* ================= EMPTY ================= */}
          {!loading && posts.length === 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-12 text-center shadow">
              <FiFileText className="mx-auto text-5xl text-slate-400 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                No posts yet
              </h3>
              <p className="text-slate-500 dark:text-slate-400 mt-2">
                Start writing and publish your first post.
              </p>
            </div>
          )}

          {/* ================= POSTS LIST ================= */}
          {!loading &&
            posts.map((post) => (
              <article
                key={post._id}
                onClick={() => navigate(`/blogs/${post._id}`)}
                className="group cursor-pointer bg-white dark:bg-[#1D293D] border border-slate-200 dark:border-slate-700 rounded-xl shadow hover:shadow-xl transition p-6 mb-6"
              >
                <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 transition">
                  {post.title}
                </h3>

                <p className="mt-2 text-slate-600 dark:text-slate-400 line-clamp-3">
                  {stripHtml(post.content).slice(0, 100)}...
                </p>

                <div
                  className="flex items-center justify-between mt-6"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/update-post/${post._id}`)}
                      className="flex items-center gap-1 px-4 py-2 text-sm rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition"
                    >
                      <FiEdit /> Edit
                    </button>

                    <button
                      disabled={deleteLoading === post._id}
                      onClick={() => handleDeletePost(post._id)}
                      className="flex items-center gap-1 px-4 py-2 text-sm rounded-md bg-red-500 text-white hover:bg-red-600 transition disabled:opacity-70"
                    >
                      {deleteLoading === post._id ? (
                        <>
                          <FiLoader className="animate-spin" /> Deleting
                        </>
                      ) : (
                        <>
                          <FiTrash2 /> Delete
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
};

export default UserDashboard;
