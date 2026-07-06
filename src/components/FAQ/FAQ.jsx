import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import faqs from "../../data/faq";
import { ChevronDown, Search, HelpCircle, MessageCircle, X } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const [search, setSearch] = useState("");

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) =>
      faq.question.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-white py-28 text-slate-900 dark:bg-slate-950 dark:text-white"
    >
      {/* Ambient background — consistent with rest of the site */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-20 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -25, 0], y: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-blue-500/10 blur-[140px] pointer-events-none"
      />

      <div className="relative container mx-auto px-6 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-600 dark:text-cyan-300"
          >
            <HelpCircle className="mr-2 h-4 w-4" />
            Frequently Asked Questions
          </motion.span>

          <h2 className="mt-6 text-4xl font-black leading-tight md:text-5xl tracking-tight">
            Everything You Need
            <span className="bg-linear-to-r from-cyan-400 via-sky-500 to-blue-600 bg-clip-text text-transparent">
              {" "}
              To Know
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-500 dark:text-slate-400">
            Find quick answers about our platform, pricing, security,
            integrations, subscriptions, and customer support.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-xl"
        >
          <div className="group relative">
            {/* focus glow */}
            <div className="pointer-events-none absolute -inset-0.5 rounded-2xl bg-linear-to-r from-cyan-500 to-blue-600 opacity-0 blur transition-opacity duration-300 group-focus-within:opacity-40" />

            <div className="relative">
              <Search
                className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 transition-colors duration-300 group-focus-within:text-cyan-500"
                size={20}
              />

              <input
                type="text"
                placeholder="Search your question..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-14 pr-12 text-slate-900 outline-none transition-all duration-300 focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />

              <AnimatePresence>
                {search && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    onClick={() => setSearch("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-500 transition-colors"
                    aria-label="Clear search"
                  >
                    <X size={18} />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>

          <AnimatePresence>
            {search && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="mt-3 text-center text-sm text-slate-400 dark:text-slate-500"
              >
                {filteredFaqs.length} result{filteredFaqs.length !== 1 && "s"} found
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* FAQ list */}
        <div className="mx-auto mt-12 max-w-4xl space-y-5">
          <AnimatePresence mode="wait">
            {filteredFaqs.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
              >
                No FAQ found. Try a different keyword.
              </motion.div>
            ) : (
              <motion.div key="list" className="space-y-5">
                {filteredFaqs.map((faq, index) => {
                  const open = openIndex === index;

                  return (
                    <motion.div
                      key={faq.question}
                      layout
                      initial={{ opacity: 0, y: 35 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className={`overflow-hidden rounded-2xl border backdrop-blur-lg transition-colors duration-300 ${
                        open
                          ? "border-cyan-400/50 bg-cyan-500/4 shadow-lg shadow-cyan-500/10"
                          : "border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/70"
                      }`}
                    >
                      <button
                        onClick={() => setOpenIndex(open ? -1 : index)}
                        className="flex w-full items-center justify-between gap-4 px-7 py-6 text-left transition hover:bg-slate-100/60 dark:hover:bg-slate-800/50"
                      >
                        <h3
                          className={`text-lg font-semibold transition-colors duration-300 ${
                            open ? "text-cyan-600 dark:text-cyan-400" : ""
                          }`}
                        >
                          {faq.question}
                        </h3>

                        <motion.div
                          animate={{ rotate: open ? 180 : 0 }}
                          transition={{ duration: 0.35, ease: "easeInOut" }}
                          className={`shrink-0 flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-300 ${
                            open
                              ? "border-cyan-400 text-cyan-500 bg-cyan-500/10"
                              : "border-slate-300 dark:border-slate-600 text-slate-500"
                          }`}
                        >
                          <ChevronDown size={16} />
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          >
                            <div className="border-t border-slate-200 px-7 py-6 leading-8 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          whileHover={{ y: -4 }}
          className="mx-auto mt-20 max-w-3xl rounded-3xl border border-cyan-500/20 bg-linear-to-r from-cyan-600/10 to-blue-500/10 p-10 text-center backdrop-blur-xl"
        >
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10"
          >
            <MessageCircle size={30} className="text-cyan-600 dark:text-cyan-400" />
          </motion.div>

          <h3 className="mt-5 text-3xl font-bold">Still Have Questions?</h3>

          <p className="mt-4 text-slate-600 dark:text-slate-300">
            Our friendly support team is available around the clock to help
            you with setup, pricing, integrations, or any technical issues.
          </p>

          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="relative mt-8 overflow-hidden rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-cyan-500/30"
          >
            <span className="relative z-10">Contact Support</span>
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