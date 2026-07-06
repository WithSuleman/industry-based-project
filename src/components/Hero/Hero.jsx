import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useScroll,
} from "framer-motion";
import {
  FaArrowRight,
  FaPlay,
  FaChartLine,
  FaUsers,
  FaRocket,
  FaCheckCircle,
  FaTimes,
} from "react-icons/fa";

const stats = [
  { value: 98, suffix: "%", label: "Customer Satisfaction" },
  { value: 25, suffix: "K+", label: "Active Users" },
  { value: 120, suffix: "+", label: "Countries" },
];

const logos = ["Microsoft", "Google", "Stripe", "Slack", "Dropbox", "Notion", "Figma"];

// Words that cycle through the typewriter heading
const typewriterWords = [
  "SaaS Business",
  "Online Store",
  "Startup Idea",
  "Marketing Team",
  "Customer Base",
];

// Fake live-activity feed for the social-proof toast
const activityFeed = [
  { name: "Ayesha K.", action: "started a free trial", place: "Lahore" },
  { name: "Daniel R.", action: "upgraded to Pro", place: "Berlin" },
  { name: "Wei Chen", action: "just signed up", place: "Singapore" },
  { name: "Fatima S.", action: "connected their CRM", place: "Dubai" },
  { name: "Lucas M.", action: "invited their team", place: "São Paulo" },
];

// Confetti colors reused for the CTA burst
const confettiColors = ["#22d3ee", "#3b82f6", "#6366f1", "#a855f7", "#f472b6"];

// Container/stagger variants for the left column
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

// Animated count-up number
const Counter = ({ value, suffix }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = null;
    const duration = 1600;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplay(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };

    const frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <>
      {display}
      {suffix}
    </>
  );
};

// Typewriter — types a word out, pauses, deletes it, then moves to the next word
const Typewriter = ({
  words,
  typingSpeed = 90,
  deletingSpeed = 45,
  pauseAfterType = 1600,
  pauseAfterDelete = 400,
}) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("typing"); // typing | pausing | deleting | waiting

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout;

    if (phase === "typing") {
      if (text.length < currentWord.length) {
        timeout = setTimeout(
          () => setText(currentWord.slice(0, text.length + 1)),
          typingSpeed
        );
      } else {
        timeout = setTimeout(() => setPhase("pausing"), pauseAfterType);
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), 0);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timeout = setTimeout(
          () => setText(currentWord.slice(0, text.length - 1)),
          deletingSpeed
        );
      } else {
        timeout = setTimeout(() => setPhase("waiting"), pauseAfterDelete);
      }
    } else if (phase === "waiting") {
      setWordIndex((prev) => (prev + 1) % words.length);
      setPhase("typing");
    }

    return () => clearTimeout(timeout);
  }, [text, phase, wordIndex, words, typingSpeed, deletingSpeed, pauseAfterType, pauseAfterDelete]);

  return (
    <span className="relative inline-block min-h-[1.1em]">
      <span className="bg-linear-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent bg-size-[200%_auto] animate-[gradient-x_4s_ease_infinite]">
        {text}
      </span>
      <motion.span
        aria-hidden
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.7, repeat: Infinity, repeatType: "reverse" }}
        className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] bg-cyan-400 align-middle"
      />
    </span>
  );
};

// Magnetic wrapper for buttons — follows cursor slightly within its bounds
const Magnetic = ({ children, strength = 18 }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set((relX / rect.width) * strength);
    y.set((relY / rect.height) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
};

// Scroll progress bar pinned to the very top of the viewport
const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 40,
    mass: 0.2,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-linear-to-r from-cyan-400 via-blue-500 to-indigo-500"
    />
  );
};

// Confetti burst that fires once from a given origin point, then cleans itself up
const ConfettiBurst = ({ originX, originY, onDone }) => {
  const particles = useRef(
    Array.from({ length: 18 }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / 18 + Math.random() * 0.4;
      const distance = 60 + Math.random() * 70;
      return {
        id: i,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance,
        color: confettiColors[i % confettiColors.length],
        size: 5 + Math.random() * 5,
        rotate: Math.random() * 360,
      };
    })
  ).current;

  useEffect(() => {
    const timer = setTimeout(onDone, 900);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-[70]"
      style={{ left: originX, top: originY }}
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: p.dx, y: p.dy, opacity: 0, rotate: p.rotate }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "absolute",
            width: p.size,
            height: p.size * 0.4,
            background: p.color,
            borderRadius: 2,
          }}
        />
      ))}
    </div>
  );
};

// Rotating "someone just did X" social-proof toast, bottom-left
const LiveActivityToast = () => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const cycle = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % activityFeed.length);
        setVisible(true);
      }, 400);
    }, 4200);
    return () => clearInterval(cycle);
  }, []);

  const item = activityFeed[index];

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden sm:block">
      <AnimatePresence mode="wait">
        {visible && (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white/90 dark:border-white/10 dark:bg-slate-900/90 backdrop-blur-xl px-4 py-3 shadow-xl max-w-xs"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-snug">
              <span className="font-semibold">{item.name}</span> from{" "}
              {item.place} {item.action}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Video modal shown when "Watch Demo" is clicked
const VideoModal = ({ onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 backdrop-blur-md px-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-slate-950"
      >
        <button
          onClick={onClose}
          aria-label="Close video"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          <FaTimes />
        </button>

        <div className="aspect-video w-full bg-linear-to-br from-slate-900 via-slate-950 to-black flex items-center justify-center relative overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 30%, rgba(34,211,238,0.4), transparent 60%), radial-gradient(circle at 70% 70%, rgba(99,102,241,0.4), transparent 60%)",
            }}
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-white/95 text-cyan-600 shadow-2xl"
          >
            <FaPlay className="text-2xl translate-x-0.5" />
          </motion.button>
          <p className="absolute bottom-6 left-6 text-slate-400 text-sm">
            Product walkthrough · 2:14
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Dashboard preview card with cursor-tracked 3D tilt + glare
const TiltDashboardCard = () => {
  const ref = useRef(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 220, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 220, damping: 20 });

  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.18), transparent 55%)`;

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 14);
    rotateX.set((0.5 - py) * 14);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformPerspective: 1000,
      }}
      className="relative rounded-3xl border border-black/10 bg-black/5 dark:border-white/10 dark:bg-white/5 backdrop-blur-2xl p-7 shadow-[0_20px_80px_rgba(0,0,0,.15)] dark:shadow-[0_20px_80px_rgba(0,0,0,.5)]"
    >
      <motion.div
        aria-hidden
        style={{ background: glareBackground }}
        className="pointer-events-none absolute inset-0 rounded-3xl"
      />

      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-2xl font-bold">Analytics Dashboard</h3>
          <p className="text-slate-500 dark:text-slate-400">Live Performance</p>
        </div>
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
        </span>
      </div>

      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 250 }}
        className="rounded-2xl bg-linear-to-br from-cyan-500 to-blue-600 h-56 flex items-center justify-center overflow-hidden relative"
      >
        <motion.div
          animate={{ rotate: [0, 6, 0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <FaChartLine className="text-8xl text-white drop-shadow-lg" />
        </motion.div>
      </motion.div>

      <div className="space-y-4 mt-8">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>Revenue</span>
            <span>92%</span>
          </div>
          <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "92%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-linear-to-r from-cyan-400 to-cyan-500"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>Growth</span>
            <span>84%</span>
          </div>
          <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "84%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-linear-to-r from-blue-400 to-blue-600"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 mt-8">
        <motion.div
          whileHover={{ y: -4 }}
          className="rounded-2xl bg-slate-100 dark:bg-slate-900/80 p-5"
        >
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Monthly Revenue
          </p>
          <h2 className="text-3xl font-bold mt-2">$48.5K</h2>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="rounded-2xl bg-slate-100 dark:bg-slate-900/80 p-5"
        >
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Active Users
          </p>
          <h2 className="text-3xl font-bold mt-2">12.4K</h2>
        </motion.div>
      </div>
    </motion.div>
  );
};

const Hero = () => {
  const sectionRef = useRef(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [confetti, setConfetti] = useState(null);

  // Ambient cursor spotlight across the whole hero
  const spotX = useMotionValue(-9999);
  const spotY = useMotionValue(-9999);
  const springSpotX = useSpring(spotX, { stiffness: 120, damping: 25 });
  const springSpotY = useSpring(spotY, { stiffness: 120, damping: 25 });
  const spotlightBackground = useMotionTemplate`radial-gradient(600px circle at ${springSpotX}px ${springSpotY}px, rgba(34,211,238,0.12), transparent 65%)`;

  const handleSectionMouseMove = (e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };

  const handleGetStarted = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setConfetti({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleSectionMouseMove}
      className="relative overflow-hidden bg-white text-slate-900 dark:bg-[#020617] dark:text-white pt-32 pb-24"
    >
      <ScrollProgressBar />
      <LiveActivityToast />

      <AnimatePresence>
        {videoOpen && <VideoModal onClose={() => setVideoOpen(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {confetti && (
          <ConfettiBurst
            originX={confetti.x}
            originY={confetti.y}
            onDone={() => setConfetti(null)}
          />
        )}
      </AnimatePresence>

      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-600/20 via-violet-600/10 to-cyan-500/20" />

      {/* Cursor-follow ambient spotlight */}
      <motion.div
        aria-hidden
        style={{ background: spotlightBackground }}
        className="pointer-events-none absolute inset-0"
      />

      <motion.div
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-0 w-112.5 h-112.5 bg-cyan-500/20 blur-[140px] rounded-full"
      />
      <motion.div
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 right-0 w-112.5 h-112.5 bg-blue-600/20 blur-[140px] rounded-full"
      />

      {/* subtle grid overlay for depth */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Floating ambient particles */}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute h-1.5 w-1.5 rounded-full bg-cyan-400/40 dark:bg-cyan-300/40"
          style={{
            left: `${8 + i * 9}%`,
            top: `${15 + (i % 5) * 15}%`,
          }}
          animate={{
            y: [0, -18, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 4 + (i % 4),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <motion.div
              variants={fadeUp}
              whileHover={{ scale: 1.03 }}
              className="relative inline-flex items-center gap-2 px-5 py-2 rounded-full bg-black/5 border border-black/10 text-cyan-600 dark:bg-white/5 dark:border-white/10 dark:text-cyan-300 backdrop-blur-xl mb-7 overflow-hidden"
            >
              <motion.span
                aria-hidden
                className="absolute inset-0 rounded-full"
                animate={{
                  boxShadow: [
                    "0 0 0px rgba(34,211,238,0.0)",
                    "0 0 18px rgba(34,211,238,0.35)",
                    "0 0 0px rgba(34,211,238,0.0)",
                  ],
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              />
              <FaCheckCircle className="relative z-10" />
              <span className="relative z-10">Trusted by 10,000+ Companies</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight tracking-tight"
            >
              Grow Your
              <br />
              <Typewriter words={typewriterWords} />
              <br />
              Faster Than Ever
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-8 text-slate-600 dark:text-slate-300 text-lg leading-8 max-w-xl"
            >
              Powerful analytics, automation, CRM, team collaboration,
              customer insights and AI-powered workflows to accelerate
              your business growth.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-5 mt-10">
              <Magnetic>
                <motion.button
                  onClick={handleGetStarted}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="group relative overflow-hidden bg-linear-to-r from-cyan-500 to-blue-600 shadow-xl shadow-cyan-500/20 rounded-xl px-8 py-4 flex items-center gap-3 font-semibold text-white"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Get Started
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 bg-white/25 -translate-x-full"
                    whileHover={{ translateX: "100%" }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                  />
                </motion.button>
              </Magnetic>

              <Magnetic strength={12}>
                <motion.button
                  onClick={() => setVideoOpen(true)}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="group border border-black/10 hover:border-cyan-400 bg-black/5 backdrop-blur-xl rounded-xl px-8 py-4 flex items-center gap-3 hover:bg-black/10 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 transition-colors duration-300"
                >
                  <motion.span
                    className="flex items-center justify-center"
                    whileHover={{ scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <FaPlay className="text-cyan-500 dark:text-cyan-400" />
                  </motion.span>
                  Watch Demo
                </motion.button>
              </Magnetic>
            </motion.div>

            {/* FEATURES */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-6 mt-10 text-sm text-slate-600 dark:text-slate-300"
            >
              {["No Credit Card", "Free 14 Days", "Cancel Anytime"].map((text) => (
                <motion.div
                  key={text}
                  whileHover={{ x: 3 }}
                  className="flex items-center gap-2"
                >
                  <FaCheckCircle className="text-cyan-400" />
                  {text}
                </motion.div>
              ))}
            </motion.div>

            {/* STATS */}
            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-6 mt-14">
              {stats.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -8, borderColor: "rgba(34,211,238,0.5)" }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="rounded-2xl border border-black/10 bg-black/5 dark:border-white/10 dark:bg-white/5 backdrop-blur-xl p-5"
                >
                  <h2 className="text-3xl font-bold text-cyan-500 dark:text-cyan-400">
                    <Counter value={item.value} suffix={item.suffix} />
                  </h2>
                  <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <TiltDashboardCard />

            {/* Floating Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [-12, 12, -12],
              }}
              transition={{
                opacity: { duration: 0.6, delay: 0.6 },
                scale: { duration: 0.6, delay: 0.6 },
                y: { repeat: Infinity, duration: 5, ease: "easeInOut" },
              }}
              className="absolute -top-8 -left-8 rounded-2xl bg-white dark:bg-slate-900/90 border border-cyan-500/20 backdrop-blur-xl p-5 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <FaRocket className="text-cyan-500 dark:text-cyan-400 text-2xl" />
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Growth</p>
                  <h3 className="font-bold text-xl">+85%</h3>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [12, -12, 12],
              }}
              transition={{
                opacity: { duration: 0.6, delay: 0.8 },
                scale: { duration: 0.6, delay: 0.8 },
                y: { repeat: Infinity, duration: 6, ease: "easeInOut" },
              }}
              className="absolute -bottom-8 right-0 rounded-2xl bg-white dark:bg-slate-900/90 border border-green-500/20 backdrop-blur-xl p-5 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <FaUsers className="text-green-500 dark:text-green-400 text-2xl" />
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">New Users</p>
                  <h3 className="font-bold text-xl">+2,430</h3>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Trusted Logos — auto-scrolling marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 border-t border-black/10 dark:border-white/10 pt-10"
        >
          <p className="text-center text-slate-400 dark:text-slate-500 text-sm uppercase tracking-widest mb-8">
            Trusted by Innovative Teams
          </p>

          <div className="relative overflow-hidden mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <motion.div
              className="flex gap-16 w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            >
              {[...logos, ...logos].map((logo, i) => (
                <span
                  key={`${logo}-${i}`}
                  className="text-slate-400 dark:text-slate-500 font-semibold text-lg whitespace-nowrap hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors duration-300"
                >
                  {logo}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="flex justify-center mt-20"
      >
        <a
          href="#features"
          className="text-slate-400 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors duration-300"
        >
          ↓ Scroll Down
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;