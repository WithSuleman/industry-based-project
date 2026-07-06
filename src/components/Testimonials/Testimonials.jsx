import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import testimonials from "../../data/testimonials";
import { ChevronLeft, ChevronRight, Quote, Star, Pause, Play } from "lucide-react";

const AUTOPLAY_MS = 5500;

const variants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 80 : -80,
    scale: 0.94,
    rotateY: direction > 0 ? 8 : -8,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotateY: 0,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -80 : 80,
    scale: 0.94,
    rotateY: direction > 0 ? -8 : 8,
  }),
};

export default function Testimonials() {
  const [[current, direction], setCurrent] = useState([0, 0]);
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const total = testimonials.length;
  const sectionRef = useRef(null);

  const go = (newDirection) => {
    setCurrent(([prev]) => [
      (prev + newDirection + total) % total,
      newDirection,
    ]);
    setProgressKey((k) => k + 1);
  };

  const goTo = (index) => {
    setCurrent(([prev]) => [index, index > prev ? 1 : -1]);
    setProgressKey((k) => k + 1);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, progressKey]);

  // Keyboard navigation: Left/Right arrow keys move the slider
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setPaused(true);
        go(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setPaused(true);
        go(1);
      }
    };

    const node = sectionRef.current;
    node?.addEventListener("keydown", handleKeyDown);
    return () => node?.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const item = testimonials[current];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      tabIndex={0}
      role="region"
      aria-label="Testimonials carousel"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100 py-28 text-slate-900 outline-none dark:from-slate-950 dark:via-slate-900 dark:to-black dark:text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background ambience */}
      <motion.div
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/20 blur-[150px]"
      />
      <motion.div
        animate={{ opacity: [1, 0.6, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-[150px]"
      />

      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <p className="font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            Testimonials
          </p>
          <h2 className="mt-4 text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl md:text-6xl">
            Loved by Thousands
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-500 dark:text-slate-400">
            See why startups and enterprises trust our platform to power
            their business every single day.
          </p>
        </motion.div>

        {/* Card */}
        <div className="relative flex items-center justify-center">
          <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 select-none text-[10rem] font-serif leading-none text-cyan-500/5 dark:text-white/5">
            &ldquo;
          </span>

          <div
            className="relative mx-12 w-full max-w-4xl sm:mx-16 md:mx-0"
            style={{ perspective: 1200 }}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={item.id}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-black/10 bg-black/5 p-10 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5 md:p-14"
                role="group"
                aria-roledescription="slide"
                aria-label={`Testimonial ${current + 1} of ${total}`}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 18 }}
                >
                  <Quote className="mb-8 text-cyan-500 dark:text-cyan-400" size={56} />
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="text-xl leading-9 text-slate-700 dark:text-slate-300 md:text-2xl md:leading-10"
                >
                  &ldquo;{item.review}&rdquo;
                </motion.p>

                {/* Rating */}
                <div className="mt-8 flex gap-1">
                  {[...Array(item.rating)].map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.06, type: "spring", stiffness: 400, damping: 12 }}
                    >
                      <Star size={20} className="fill-yellow-400 text-yellow-400" />
                    </motion.span>
                  ))}
                </div>

                {/* User */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.4 }}
                  className="mt-10 flex items-center gap-5"
                >
                  <div className="relative">
                    <span className="absolute inset-0 -m-1 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-500 opacity-60 blur-sm" />
                    <img
                      src={item.image}
                      alt={item.name}
                      className="relative h-20 w-20 rounded-full border-4 border-cyan-500 object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400">
                      {item.role}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Previous */}
          <motion.button
            onClick={() => {
              setPaused(true);
              go(-1);
            }}
            whileHover={{ scale: 1.1, x: -2 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Previous testimonial"
            className="absolute left-0 z-10 rounded-full bg-black/10 p-3 text-slate-900 transition-colors duration-300 hover:bg-cyan-500 hover:text-white dark:bg-white/10 dark:text-white sm:p-4 md:-left-10"
          >
            <ChevronLeft />
          </motion.button>

          {/* Next */}
          <motion.button
            onClick={() => {
              setPaused(true);
              go(1);
            }}
            whileHover={{ scale: 1.1, x: 2 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Next testimonial"
            className="absolute right-0 z-10 rounded-full bg-black/10 p-3 text-slate-900 transition-colors duration-300 hover:bg-cyan-500 hover:text-white dark:bg-white/10 dark:text-white sm:p-4 md:-right-10"
          >
            <ChevronRight />
          </motion.button>
        </div>

        {/* Dots + progress + play/pause */}
        <div className="mt-12 flex items-center justify-center gap-6">
          <div className="flex gap-3">
            {testimonials.map((t, index) => (
              <button
                key={t.id}
                onClick={() => goTo(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className="relative h-2.5 overflow-hidden rounded-full bg-slate-300 transition-all duration-300 dark:bg-slate-700"
                style={{ width: current === index ? 40 : 10 }}
              >
                {current === index && !paused && (
                  <motion.span
                    key={progressKey}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                    className="absolute inset-y-0 left-0 bg-cyan-400"
                  />
                )}
                {current === index && paused && (
                  <span className="absolute inset-0 bg-cyan-400" />
                )}
              </button>
            ))}
          </div>

          <motion.button
            onClick={() => setPaused((p) => !p)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={paused ? "Play autoplay" : "Pause autoplay"}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-black/10 text-slate-600 transition-colors duration-300 hover:bg-cyan-500 hover:text-white dark:bg-white/10 dark:text-slate-300"
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </motion.button>
        </div>
      </div>
    </section>
  );
}
