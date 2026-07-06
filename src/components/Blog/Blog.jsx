import { motion } from "framer-motion";
import blogs from "../../data/blogs";
import { Calendar, Clock, ArrowRight, User, Sparkles } from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 60, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Blog() {
  return (
    <section
      id="blog"
      className="relative overflow-hidden py-28 bg-linear-to-b from-white via-slate-50 to-white text-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-white"
    >
      {/* Ambient background — consistent with rest of the site */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-24 w-100 h-100 bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -25, 0], y: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 -right-24 w-100 h-100 bg-blue-500/10 blur-[140px] rounded-full pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 mb-5 border border-cyan-500/20"
          >
            <Sparkles size={18} />
            Latest Articles
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight">
            Insights From
            <span className="bg-linear-to-r from-cyan-400 via-sky-500 to-blue-600 bg-clip-text text-transparent">
              {" "}Our Blog
            </span>
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-slate-500 dark:text-gray-400 text-lg">
            Stay updated with the latest trends in SaaS, Artificial
            Intelligence, Product Design, Web Development and Startup Growth.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid lg:grid-cols-3 gap-8"
        >
          {blogs.map((blog) => (
            <motion.div
              key={blog.id}
              variants={item}
              whileHover={{ y: -12 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="group relative rounded-3xl overflow-hidden bg-black/5 backdrop-blur-xl border border-black/10 hover:border-cyan-500/60 dark:bg-white/5 dark:border-white/10 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-60 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Gradient overlay for depth + legibility */}
                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {blog.featured && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="absolute top-5 left-5 bg-linear-to-r from-cyan-500 to-blue-600 text-white text-xs px-4 py-2 rounded-full font-semibold shadow-lg"
                  >
                    Featured
                  </motion.span>
                )}

                {/* Category chip slides up on hover */}
                <span className="absolute bottom-5 left-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm text-cyan-600 dark:text-cyan-400 text-xs font-semibold px-3 py-1.5 rounded-full">
                  {blog.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-7">
                <span className="text-cyan-600 dark:text-cyan-400 text-sm font-semibold">
                  {blog.category}
                </span>

                <h3 className="text-2xl font-bold mt-3 mb-4 text-slate-900 dark:text-white group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors duration-300">
                  {blog.title}
                </h3>

                <p className="text-slate-500 dark:text-gray-400 leading-7">
                  {blog.description}
                </p>

                {/* Meta */}
                <div className="flex flex-wrap gap-5 mt-7 text-sm text-slate-400 dark:text-gray-500">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    {blog.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {blog.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    {blog.readTime}
                  </div>
                </div>

                {/* Button */}
                <button className="mt-8 flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-semibold group-hover:gap-4 transition-all duration-300">
                  Read Article
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ArrowRight size={18} />
                  </motion.span>
                </button>
              </div>

              {/* Bottom accent line grows on hover */}
              <motion.span
                aria-hidden
                className="absolute bottom-0 left-0 h-0.75 bg-linear-to-r from-cyan-400 to-blue-600 w-0 group-hover:w-full transition-all duration-500 ease-out"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="relative overflow-hidden px-8 py-4 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 font-semibold text-lg text-white shadow-lg shadow-cyan-500/30 group"
          >
            <span className="relative z-10">Explore All Articles</span>
            <motion.span
              aria-hidden
              className="absolute inset-0 bg-white/20 -translate-x-full"
              whileHover={{ translateX: "100%" }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}