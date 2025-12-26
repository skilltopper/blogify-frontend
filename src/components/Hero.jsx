import { FiSearch, FiEdit3 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {

  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-24 lg:py-28">
        
        <div className="mx-auto max-w-3xl text-center">
          
          {/* Badge */}
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-1 text-sm font-medium text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400">
            ✍️ Read • Learn • Share Knowledge
          </span>

          {/* Heading */}
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Discover stories, ideas & insights from writers worldwide
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Explore high-quality blogs on technology, career growth, education,
            and personal development — written by passionate creators.
          </p>

          {/* Search Bar */}
          <div className="mx-auto mt-10 flex max-w-xl items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm transition focus-within:ring-2 focus-within:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900">
            <FiSearch className="ml-2 text-slate-400" />
            <input
              type="text"
              placeholder="Search blogs, topics, or authors..."
              className="w-full bg-transparent px-2 py-2 text-slate-900 placeholder-slate-400 outline-none dark:text-slate-100"
            />
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button onClick={() => navigate("/blogs")} className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
              <FiSearch />
              Explore Blogs
            </button>

            <button onClick={() => navigate("/create-post")} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
              <FiEdit3 />
              Start Writing
            </button>
          </div>

        </div>
      </div>

      {/* Background Decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>
    </section>
  );
};

export default HeroSection;
