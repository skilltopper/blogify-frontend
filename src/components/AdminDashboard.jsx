import { useEffect, useState } from "react";
import axiosInstance from "../api/axios";
import { useNavigate } from "react-router-dom";
import {
  FiUsers,
  FiFileText,
  FiAlertCircle,
  FiLoader,
  FiTrash2,
  FiEdit,
} from "react-icons/fi";
import getErrorMessage from "../utils/errorHandler";

/* ===================== HELPERS ===================== */
const stripHtml = (html = "") => {
  return html
    .replace(/<style[^>]*>.*?<\/style>/gi, "")
    .replace(/<script[^>]*>.*?<\/script>/gi, "")
    .replace(/<\/?[^>]+(>|$)/g, "")
    .replace(/\s+/g, " ")
    .trim();
};

const truncateText = (text = "", limit = 45) => {
  return text.length > limit ? text.slice(0, limit) + "..." : text;
};

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);

  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingPosts, setLoadingPosts] = useState(true);

  const [usersError, setUsersError] = useState("");
  const [postsError, setPostsError] = useState("");

  const [actionLoading, setActionLoading] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(null);

  /* ================= FETCH USERS ================= */
  const fetchUsers = async () => {
    try {
      setLoadingUsers(true);
      const { data } = await axiosInstance.get("/user/all-users");
      setUsers(data?.data || []);
    } catch (err) {
      setUsersError(getErrorMessage(err));
    } finally {
      setLoadingUsers(false);
    }
  };

  /* ================= FETCH POSTS ================= */
  const fetchPosts = async () => {
    try {
      setLoadingPosts(true);
      const { data } = await axiosInstance.get("/blog/get");

      const sortedPosts = (data?.data || []).sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );

      setPosts(sortedPosts);
    } catch (err) {
      setPostsError(getErrorMessage(err));
    } finally {
      setLoadingPosts(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchPosts();
  }, []);

  /* ================= BLOCK / UNBLOCK ================= */
  const toggleBlockUser = async (userId) => {
    const snapshot = [...users];

    try {
      setActionLoading(userId);

    
      // Optimistic UI
      setUsers((prev) =>
        prev.map((u) =>
          u._id === userId ? { ...u, isBlocked: !u.isBlocked } : u
        )
      );

      const res = await axiosInstance.patch(`/user/toggle-block/${userId}`);

    } catch (err) {
      setUsers(snapshot);
      setUsersError(getErrorMessage(err));
    } finally {
      setActionLoading(null);
    }
  };

  /* ================= DELETE POST ================= */
  const handleDeletePost = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      setDeleteLoading(postId);
      await axiosInstance.delete(`/blog/delete/${postId}`);
      setPosts((prev) => prev.filter((p) => p._id !== postId));
    } catch (err) {
      setPostsError(getErrorMessage(err));
    } finally {
      setDeleteLoading(null);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 dark:bg-slate-900 px-6 py-10">
      {/* ================= HEADER ================= */}
      <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            Admin Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Manage users and blog content
          </p>
        </div>

        <button
          onClick={() => navigate("/create-post")}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition focus:ring-2 focus:ring-indigo-400 cursor-pointer"
        >
          + Create Post
        </button>
      </div>

      {/* ================= USERS ================= */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow border border-slate-200 dark:border-slate-700 mb-12">
        <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-200 dark:border-slate-700">
          <FiUsers className="text-indigo-500" />
          <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
            Users
          </h2>
        </div>

        <div className="p-6 overflow-x-auto">
          {loadingUsers ? (
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <FiLoader className="animate-spin" /> Loading users...
            </div>
          ) : usersError ? (
            <div className="flex items-center gap-2 text-red-500">
              <FiAlertCircle /> {usersError}
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="text-left py-2">Name</th>
                  <th className="text-left">Email</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map((u) => (
                  <tr
                    key={u._id}
                    className="border-t border-slate-200 dark:border-slate-700"
                  >
                    <td className="py-3 font-medium text-slate-800 dark:text-slate-100">
                      {u.name}
                    </td>

                    <td className="text-slate-600 dark:text-slate-400">
                      {u.email}
                    </td>

                    <td>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          u.isBlocked
                            ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-300"
                            : "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-300"
                        }`}
                      >
                        {u.isBlocked ? "Blocked" : "Active"}
                      </span>
                    </td>

                    <td>
                      <button
                        disabled={actionLoading === u._id}
                        onClick={() => toggleBlockUser(u._id)}
                        className={`px-4 py-1.5 rounded-md text-xs font-semibold cursor-pointer text-white transition ${
                          u.isBlocked
                            ? "bg-green-600 hover:bg-green-700"
                            : "bg-red-500 hover:bg-red-600"
                        } disabled:opacity-60`}
                      >
                        {actionLoading === u._id
                          ? "Updating..."
                          : u.isBlocked
                          ? "Unblock"
                          : "Block"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* ================= POSTS ================= */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-200 dark:border-slate-700">
          <FiFileText className="text-indigo-500" />
          <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
            All Blog Posts
          </h2>
        </div>

        <div className="p-6">
          {loadingPosts ? (
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <FiLoader className="animate-spin" /> Loading posts...
            </div>
          ) : postsError ? (
            <div className="flex items-center gap-2 text-red-500">
              <FiAlertCircle /> {postsError}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {posts.map((post) => (
                <div
                  onClick={() => navigate(`/blogs/${post._id}`)}
                  key={post._id}
                  className="border  cursor-pointer border-slate-200 dark:border-slate-700 rounded-xl p-4 bg-slate-50 dark:bg-slate-900 hover:shadow-lg transition"
                >
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100">
                    {post.title}
                  </h3>

                   <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                    {truncateText(stripHtml(post.content), 45)}
                  </p>

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/update-post/${post._id}`);
                      }}
                      className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 cursor-pointer  rounded-md text-sm"
                    >
                      <FiEdit /> Edit
                    </button>

                    <button
                      disabled={deleteLoading === post._id}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeletePost(post._id);
                      }}
                      className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md text-sm cursor-pointer disabled:opacity-60"
                    >
                      {deleteLoading === post._id ? (
                        "Deleting..."
                      ) : (
                        <>
                          <FiTrash2 /> Delete
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
