const WhyChooseUs = () => {
  return (
    <section className="relative bg-white dark:bg-slate-900">
      {/* Top Divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-slate-200 dark:bg-slate-800" />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          
          {/* Text Content */}
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              A blogging platform built for readers & creators
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              We believe blogging should be simple, meaningful, and focused on
              quality content — not distractions. Our platform is designed to
              help readers discover valuable ideas and creators share knowledge
              without noise.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                "Clean, distraction-free reading experience",
                "Powerful search, filters, and content discovery",
                "Built for serious writers, learners, and professionals",
                "Secure, fast, and modern technology stack",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-indigo-500"></span>
                  <p className="text-slate-700 dark:text-slate-300">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="./about.jpg"
              alt="Blog reading experience"
              className="rounded-2xl object-cover shadow-lg"
            />

            {/* Decorative Glow */}
            <div className="absolute -bottom-8 -left-8 h-44 w-44 rounded-full bg-indigo-500/10 blur-3xl" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
