import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaCamera, FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
import { useForm } from "react-hook-form";
import axiosInstance from "../api/axios";
import getErrorMessage from "../utils/errorHandler";
import { toast } from "react-toastify";

const CreateAccountPage = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({ mode: "onTouched" });

  const [profileImage, setProfileImage] = useState(null);
  const [bannerImage, setBannerImage] = useState(null);
  const [profileFile, setProfileFile] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleProfileImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setProfileFile(file);
    setProfileImage(URL.createObjectURL(file));
  };

  const handleBannerImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setBannerFile(file);
    setBannerImage(URL.createObjectURL(file));
  };

  const onSubmit = async (data) => {
    try {
      const formPayload = new FormData();
      formPayload.append("name", data.name);
      formPayload.append("email", data.email);
      formPayload.append("password", data.password);
      if (profileFile) formPayload.append("profile", profileFile);
      if (bannerFile) formPayload.append("banner", bannerFile);

      const res = await axiosInstance.post("/user/create", formPayload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (!res.data?.success) {
        throw new Error(res.data.message || "Signup failed");
      }

      localStorage.setItem("blogify-user", JSON.stringify(res.data?.data?.user));

      toast.success("Account created successfully!");
      reset();
      setProfileImage(null);
      setBannerImage(null);
      setProfileFile(null);
      setBannerFile(null);

      navigate("/dashboard");
    } catch (err) {
      const message = getErrorMessage(err);
      toast.error(message);
    }
  };

  return (
    <section className="bg-slate-50 dark:bg-slate-900 min-h-screen flex items-center justify-center py-20 transition-colors duration-300">
      <div className="bg-white dark:bg-slate-800 shadow-xl rounded-2xl w-full max-w-2xl overflow-hidden">
        {/* Banner */}
        <div className="relative h-44 sm:h-52 bg-slate-200 dark:bg-slate-700 flex items-center justify-center cursor-pointer">
          {bannerImage ? (
            <img src={bannerImage} className="w-full h-full object-cover" />
          ) : (
            <div className="text-center">
              <p className="text-slate-500 dark:text-slate-300 font-medium">
                Upload Banner
              </p>
              <p className="text-xs text-slate-400">Recommended size: 1584 × 396 px</p>
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleBannerImage}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
        </div>

        {/* Profile */}
        <div className="relative flex justify-center -mt-16">
          <div className="relative">
            {profileImage ? (
              <img
                src={profileImage}
                className="h-32 w-32 sm:h-36 sm:w-36 rounded-full border-4 border-white dark:border-slate-800 object-cover"
              />
            ) : (
              <div className="h-32 w-32 sm:h-36 sm:w-36 rounded-full border-4 border-white dark:border-slate-800 bg-slate-300 dark:bg-slate-600 flex items-center justify-center text-4xl text-white">
                <FaUser />
              </div>
            )}
            <label className="absolute bottom-0 right-0 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-3 cursor-pointer">
              <FaCamera />
              <input type="file" accept="image/*" onChange={handleProfileImage} className="hidden" />
            </label>
          </div>
        </div>

        <div className="px-6 sm:px-12 py-8">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-6 text-center">
            Create Your Account
          </h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-slate-700 dark:text-slate-300 mb-1">Name</label>
              <input
                {...register("name", {
                  required: "Name is required",
                  minLength: { value: 3, message: "Minimum 3 characters" },
                })}
                placeholder="Your Name"
                className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-700 dark:text-white"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-slate-700 dark:text-slate-300 mb-1">Email</label>
              <input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email address",
                  },
                })}
                placeholder="you@example.com"
                className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-700 dark:text-white"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label className="block text-slate-700 dark:text-slate-300 mb-1">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 8, message: "Password must be at least 8 characters" },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
                    message: "Must include uppercase, lowercase, number & special character",
                  },
                })}
                placeholder="Password"
                className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-700 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-10 text-slate-500 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 transition"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition disabled:opacity-50"
            >
              {isSubmitting ? "Creating..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-slate-600 dark:text-slate-300">
            Already have an account?{" "}
            <Link to="/login" className="text-indigo-600 hover:underline dark:text-indigo-400">
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CreateAccountPage;
