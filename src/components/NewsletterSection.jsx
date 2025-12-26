const NewsletterSection = () => {
  return (
    <section className="relative overflow-hidden bg-indigo-600 dark:bg-indigo-700">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:py-24">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Join 10,000+ Students Learning Smarter 
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-lg text-indigo-100">
          Get the latest study tips, scholarships, career guidance, and tech
          insights directly in your inbox.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            placeholder="Enter your email address"
            className="w-full placeholder:text-gray-200 rounded-lg border-2 border-slate-900 px-4 py-3 text-slate-900 outline-none focus:ring-2 text-white focus:ring-white"
          />

          <button
            type="submit"
            className="rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-800"
          >
            Subscribe
          </button>
        </form>

        <p className="mt-3 text-sm text-indigo-100">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};

export default NewsletterSection;
