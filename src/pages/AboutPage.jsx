import React from "react";
import { Link } from "react-router-dom";

const aboutImage = "banner.jpg"; 

const AboutPage = () => {
  return (
    <section className="bg-slate-50 dark:bg-slate-900 transition-colors duration-300 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-24">
        {/* Hero Section */}
        <div className="grid gap-10 md:grid-cols-2 items-center">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
              About Blogify
            </h1>
            <p className="text-lg text-slate-700 dark:text-slate-300 mb-6">
              Blogify is a modern platform for students, writers, and professionals to share their knowledge, stories, and insights. Our mission is to provide a seamless, engaging, and easy-to-use blogging experience for everyone.
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-300 mb-6">
              Whether you’re a student looking for study guides, a tech enthusiast sharing tutorials, or a professional writing about your experiences, Blogify empowers you to create content that reaches your audience effectively.
            </p>
            <Link
              to="/blogs"
              className="inline-block rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700 transition"
            >
              Explore Blogs
            </Link>
          </div>
          <div>
            <img
              src={aboutImage}
              alt="About Blogify"
              className="w-full rounded-2xl shadow-lg dark:shadow-black/50"
            />
          </div>
        </div>

        {/* Features / Why Blogify Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-10 text-center">
            Why Choose Blogify
          </h2>
          <div className="grid gap-10 md:grid-cols-3">
            <div className="flex flex-col items-start gap-4 p-6 bg-white dark:bg-slate-800 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-indigo-600 text-3xl">📝</div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                Easy Blogging
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Publish your thoughts and knowledge in minutes with our simple and intuitive editor.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 p-6 bg-white dark:bg-slate-800 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-indigo-600 text-3xl">🚀</div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                Reach Audience
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Share your blogs and reach students, professionals, and readers worldwide.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 p-6 bg-white dark:bg-slate-800 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-indigo-600 text-3xl">🔒</div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                Secure & Private
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Your content and account are protected with secure authentication and privacy standards.
              </p>
            </div>
          </div>
        </div>

        {/* Team / Mission Section */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-6">
            Our Mission
          </h2>
          <p className="text-lg text-slate-700 dark:text-slate-300 max-w-3xl mx-auto">
            At Blogify, we aim to empower creators, learners, and professionals by providing a modern and accessible platform to share knowledge, inspire others, and grow their personal or professional presence online.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
