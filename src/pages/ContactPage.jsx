import { useState } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // Replace with your backend API
      const res = await fetch("http://localhost:3000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to send message");
      }

      setSuccess("Message sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-slate-50 dark:bg-slate-900 transition-colors duration-300 min-h-screen py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-10 text-center">
          Contact Blogify
        </h1>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: Contact Form */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              {success && <p className="text-green-500 font-medium">{success}</p>}
              {error && <p className="text-red-500 font-medium">{error}</p>}

              <div>
                <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-700 dark:text-white"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-700 dark:text-white"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-700 dark:text-white"
                  placeholder="Subject"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-700 dark:text-white"
                  placeholder="Write your message..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Right: Contact Info & Social Media */}
          <div className="flex flex-col justify-center gap-10">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
                Get in Touch
              </h2>
              <p className="text-slate-600 dark:text-slate-300">
                We'd love to hear from you! Reach out to us via the following methods or connect on social media.
              </p>

              <div className="space-y-4 text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-indigo-600 dark:text-indigo-400" />
                  <span>support@blogify.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaPhoneAlt className="text-indigo-600 dark:text-indigo-400" />
                  <span>+1 234 567 890</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-indigo-600 dark:text-indigo-400" />
                  <span>123 Blogify Street, New York, USA</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                Follow Us
              </h3>
              <div className="flex gap-4 text-white">
                <a href="#" className="p-3 rounded-full bg-indigo-600 hover:bg-indigo-700 transition">
                  <FaFacebookF />
                </a>
                <a href="#" className="p-3 rounded-full bg-indigo-600 hover:bg-indigo-700 transition">
                  <FaTwitter />
                </a>
                <a href="#" className="p-3 rounded-full bg-indigo-600 hover:bg-indigo-700 transition">
                  <FaLinkedinIn />
                </a>
                <a href="#" className="p-3 rounded-full bg-indigo-600 hover:bg-indigo-700 transition">
                  <FaInstagram />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
