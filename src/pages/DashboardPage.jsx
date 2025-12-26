import { useEffect, useState } from "react";
import axiosInstance from "../api/axios";
import UserDashboard from "../components/UserDashboard";
import AdminDashboard from "../components/AdminDashboard";
import { FiAlertTriangle, FiRefreshCw } from "react-icons/fi";
import getErrorMessage from "../utils/errorHandler"; 
import { toast } from "react-toastify";

const DashboardPage = () => {
  
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await axiosInstance.get("/user/user-details");



      if (!data?.data) {
        throw new Error("User data not found");
      }

      setUser(data.data);
    } catch (err) {
      const message = getErrorMessage(err); // <-- Use safe error handler
      setError(message);
      toast.error(message); // optional: show toast for error
   
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  /* -------------------- LOADING UI -------------------- */
  if (loading) {
    return (
      <section className="min-h-screen bg-slate-50 dark:bg-slate-900 px-6 py-16">
        <div className="max-w-6xl mx-auto animate-pulse">
          <div className="h-48 bg-slate-200 dark:bg-slate-700 rounded-xl mb-8" />
          <div className="flex items-center gap-6 mb-10">
            <div className="h-28 w-28 rounded-full bg-slate-300 dark:bg-slate-700" />
            <div className="space-y-3">
              <div className="h-6 w-48 bg-slate-300 dark:bg-slate-700 rounded" />
              <div className="h-4 w-64 bg-slate-200 dark:bg-slate-600 rounded" />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-slate-200 dark:bg-slate-800 rounded-xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* -------------------- ERROR UI -------------------- */
  if (error) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 px-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl max-w-md w-full p-8 text-center">
          <div className="flex justify-center mb-4">
            <FiAlertTriangle className="text-red-500 text-5xl" />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Failed to Load Dashboard
          </h2>

          <p className="text-slate-600 dark:text-slate-300 mb-6">{error}</p>

          <button
            onClick={fetchProfile}
            className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg transition"
          >
            <FiRefreshCw />
            Try Again
          </button>
        </div>
      </section>
    );
  }

  /* -------------------- ROLE BASED DASHBOARD -------------------- */
  return user?.role === "admin" ? (
    <AdminDashboard user={user} />
  ) : (
    <UserDashboard user={user} />
  );
};

export default DashboardPage;
