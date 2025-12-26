import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import axiosInstance from "../api/axios";
import { toast } from "react-toastify";
import getErrorMessage from "../utils/errorHandler";
import {
  FiUpload,
  FiLoader,
  FiArrowLeft,
  FiImage,
} from "react-icons/fi";

/* ================= QUILL TOOLBAR ================= */
const quillModules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["blockquote", "code-block"],
    ["link"],
    ["clean"],
  ],
};

/* ================= HELPERS ================= */
const stripHtml = (html) =>
  html.replace(/<(.|\n)*?>/g, "").trim();

const UpdatePostPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  /* ================= FETCH POST ================= */
  const fetchPost = async () => {
    try {
      const { data } = await axiosInstance.get(`/blog/get/${id}`);
      const post = data?.data;



      setTitle(post?.title || "");
      setContent(post?.content || "");
      setPreview(post?.featuredImage?.url || null);
    } catch (err) {
      toast.error(getErrorMessage(err));
      navigate("/dashboard");
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, []);

  /* ================= IMAGE HANDLER ================= */
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  /* ================= VALIDATION ================= */
  const validateForm = () => {
    if (!title.trim()) {
      toast.error("Title is required");
      return false;
    }

    if (title.trim().length < 10) {
      toast.error("Title must be at least 10 characters");
      return false;
    }

    const plainText = stripHtml(content);
    if (!plainText || plainText.length < 100) {
      toast.error("Content must be at least 100 characters");
      return false;
    }

    return true;
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("content", content);
      if (image) formData.append("featuredImage", image);

      await axiosInstance.patch(`/blog/update/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Blog updated successfully");
      navigate("/dashboard");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  /* ================= PAGE LOADING ================= */
  if (pageLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        <FiLoader className="animate-spin text-3xl" />
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-slate-100 dark:bg-[#0F172B] py-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* ================= HEADER ================= */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition"
          >
            <FiArrowLeft className="text-xl" />
          </button>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Update Blog
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* ================= LEFT ================= */}
          <div className="lg:col-span-2 bg-white dark:bg-[#1D293D] rounded-2xl shadow border border-slate-200 dark:border-slate-700 p-6 space-y-6">
            {/* TITLE */}
            <div>
              <label className="block mb-2 font-medium text-slate-700 dark:text-slate-200">
                Blog Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            {/* CONTENT */}
            <div>
              <label className="block mb-2 font-medium text-slate-700 dark:text-slate-200">
                Blog Content
              </label>
              <ReactQuill
                theme="snow"
                value={content}
                onChange={setContent}
                modules={quillModules}
                className="bg-white dark:bg-slate-800 rounded-lg"
              />
              <p className="mt-2 text-sm text-slate-500">
                Minimum 100 characters required
              </p>
            </div>
          </div>

          {/* ================= RIGHT ================= */}
          <div className="bg-white dark:bg-[#1D293D] rounded-2xl shadow border border-slate-200 dark:border-slate-700 p-6 space-y-6">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              Featured Image
            </h3>

            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-4 text-center">
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="rounded-lg object-cover w-full h-48"
                />
              ) : (
                <div className="py-10 text-slate-500 dark:text-slate-400">
                  <FiImage className="mx-auto text-4xl mb-2" />
                  <p>No image selected</p>
                </div>
              )}

              <label className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg cursor-pointer hover:bg-indigo-700 transition">
                <FiUpload />
                Change Image
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageChange}
                />
              </label>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition disabled:opacity-70"
            >
              {loading ? (
                <>
                  <FiLoader className="animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Blog"
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default UpdatePostPage;
