import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import pricingPlans from "../../data/pricing";

import { CheckCircle, Sparkles, Rocket, Crown } from "lucide-react";

const icons = {
  sparkles: Sparkles,
  rocket: Rocket,
  crown: Crown,
};

// Smooth animated price counter
const AnimatedPrice = ({ value }) => {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    let start = null;
    const from = display;
    const to = value;
    const duration = 500;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (progress < 1) requestAnimationFrame(step);
    };

    const frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <>{display}</>;
};

const cardContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const cardItem = {
  hidden: { opacity: 0, y: 60, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const featureItem = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
};

function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-white py-28 dark:bg-slate-950"
    >
      {/* Ambient background — consistent with Hero / Features */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 -top-40 h-125 w-125 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-0 bottom-0 h-100 w-100 rounded-full bg-blue-500/10 blur-[140px] pointer-events-none"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 px-5 py-2 text-sm font-semibold text-cyan-600 dark:text-cyan-400"
          >
            <Sparkles size={16} />
            Pricing Plans
          </motion.span>

          <h2 className="mt-6 text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Simple Pricing for{" "}
            <span className="bg-linear-to-r from-cyan-400 via-sky-500 to-blue-600 bg-clip-text text-transparent">
              Everyone
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-500 dark:text-slate-400">
            Choose a flexible plan that grows with your business.
            Upgrade anytime without hidden charges.
          </p>

          {/* Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative mt-10 inline-flex rounded-full bg-slate-100 dark:bg-slate-900 p-1.5"
          >
            {/* Sliding active pill */}
            <motion.div
              className="absolute top-1.5 bottom-1.5 rounded-full bg-linear-to-r from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/30"
              animate={{
                left: yearly ? "50%" : "0.375rem",
                right: yearly ? "0.375rem" : "50%",
              }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            />

            <button
              onClick={() => setYearly(false)}
              className={`relative z-10 rounded-full px-6 py-2.5 font-semibold transition-colors duration-300 ${
                !yearly ? "text-white" : "text-slate-500 dark:text-slate-400"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setYearly(true)}
              className={`relative z-10 rounded-full px-6 py-2.5 font-semibold transition-colors duration-300 ${
                yearly ? "text-white" : "text-slate-500 dark:text-slate-400"
              }`}
            >
              Yearly
              <motion.span
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-3 -top-3 rounded-full bg-green-500 px-2 py-1 text-xs text-white shadow-md"
              >
                Save 20%
              </motion.span>
            </button>
          </motion.div>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={cardContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-20 grid gap-8 lg:grid-cols-3 items-start"
        >
          {pricingPlans.map((plan) => {
            const Icon = icons[plan.icon];

            return (
              <motion.div
                key={plan.name}
                variants={cardItem}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={`relative rounded-3xl border overflow-hidden transition-colors duration-300 ${
                  plan.popular
                    ? "lg:scale-105 border-cyan-400/40 bg-linear-to-b from-cyan-600 to-blue-700 text-white shadow-2xl shadow-cyan-500/30"
                    : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-xl"
                }`}
              >
                {/* subtle animated sheen on the popular card */}
                {plan.popular && (
                  <motion.div
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-transparent -translate-x-full"
                    animate={{ translateX: ["-100%", "150%"] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.5 }}
                  />
                )}

                {plan.popular && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
                    className="absolute left-1/2 -top-5 -translate-x-1/2 z-10"
                  >
                    <span className="rounded-full bg-yellow-400 px-5 py-2 text-sm font-bold text-slate-900 shadow-lg">
                      MOST POPULAR
                    </span>
                  </motion.div>
                )}

                <div className="relative p-10">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 6 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                      plan.popular ? "bg-white/20" : "bg-cyan-100 dark:bg-cyan-900/40"
                    }`}
                  >
                    <Icon
                      size={28}
                      className={plan.popular ? "text-white" : "text-cyan-600 dark:text-cyan-400"}
                    />
                  </motion.div>

                  <h3 className="mt-6 text-3xl font-bold">{plan.name}</h3>

                  <p
                    className={`mt-3 ${
                      plan.popular ? "text-cyan-50/90" : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div className="mt-8 flex items-end">
                    <h1
                      className={`text-6xl font-extrabold tabular-nums ${
                        plan.popular ? "text-white" : "text-slate-900 dark:text-white"
                      }`}
                    >
                      $
                      <AnimatePresence mode="wait">
                        <AnimatedPrice value={yearly ? plan.yearly : plan.monthly} />
                      </AnimatePresence>
                    </h1>

                    <span
                      className={`mb-2 ml-2 ${
                        plan.popular ? "text-cyan-100" : "text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      /month
                    </span>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className={`relative mt-8 w-full overflow-hidden rounded-xl py-4 font-semibold transition-colors duration-300 ${
                      plan.popular
                        ? "bg-white text-cyan-700"
                        : "bg-linear-to-r from-cyan-500 to-blue-600 text-white"
                    }`}
                  >
                    {plan.button}
                  </motion.button>

                  <motion.div
                    variants={cardContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="mt-10 space-y-4"
                  >
                    {plan.features.map((feature) => (
                      <motion.div
                        key={feature}
                        variants={featureItem}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle
                          className={`h-5 w-5 shrink-0 ${
                            plan.popular ? "text-green-300" : "text-green-500"
                          }`}
                        />
                        <span
                          className={
                            plan.popular ? "text-cyan-50/90" : "text-slate-600 dark:text-slate-300"
                          }
                        >
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Pricing;