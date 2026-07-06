import { useEffect, useRef, useState } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  HiOutlineMoon,
  HiOutlineSun,
  HiOutlineMenuAlt3,
  HiOutlineX,
  HiOutlineSearch,
  HiOutlineBell,
  HiChevronDown,
} from "react-icons/hi";

// Simple links + one link with a mega-menu (dropdown) of sub-links
const navLinks = [
  { name: "Home", to: "home" },
  {
    name: "Product",
    to: "products",
    dropdown: [
      { name: "Overview", to: "products", desc: "See the whole platform at a glance" },
      { name: "Integrations", to: "features", desc: "Connect the tools you already use" },
      { name: "API & SDKs", to: "features", desc: "Build custom workflows fast" },
      { name: "Changelog", to: "blog", desc: "What shipped this week" },
    ],
  },
  { name: "Features", to: "features" },
  { name: "Pricing", to: "pricing" },
  { name: "Testimonials", to: "testimonials" },
  { name: "Blog", to: "blog" },
  
  { name: "Contact", to: "contact" },
];

const listVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
};

const mobileItemVariants = {
  hidden: { opacity: 0, x: -24 },
  show: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 260, damping: 22 },
  },
};

const dropdownVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 320, damping: 28 },
  },
  exit: { opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.15 } },
};

/**
 * Nav link with a bottom-to-top color fill hover effect.
 * A colored panel sits behind the label, scaled to 0 on the Y axis with
 * transform-origin at the bottom. On hover it scales up to fill the pill,
 * and the label color inverts to stay readable on top of the fill.
 */
const FillLink = ({ children, className = "", onClick, active }) => (
  <span
    onClick={onClick}
    className={`group relative isolate block cursor-pointer overflow-hidden rounded-full px-5 py-2 font-medium text-slate-600 dark:text-slate-300 transition-colors duration-300 group-hover:text-white ${className}`}
  >
    <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
      {children}
    </span>
    <span
      aria-hidden
      className="absolute inset-0 -z-0 origin-bottom scale-y-0 rounded-full bg-linear-to-t from-cyan-500 via-sky-500 to-blue-500 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
    />
    {active && (
      <motion.span
        layoutId="nav-active-pill"
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        className="absolute inset-0 -z-10 rounded-full bg-cyan-500/15 border border-cyan-500/30 dark:border-cyan-400/30"
      />
    )}
  </span>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [activeLink, setActiveLink] = useState("home");
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifCount, setNotifCount] = useState(3);
  const navRef = useRef(null);
  const searchInputRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, searchOpen]);

  // Keyboard shortcut: "/" opens search, "Esc" closes overlays
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "/" && !searchOpen) {
        const tag = document.activeElement?.tagName?.toLowerCase();
        if (tag !== "input" && tag !== "textarea") {
          e.preventDefault();
          setSearchOpen(true);
        }
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setOpenDropdown(null);
        setNotifOpen(false);
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => searchInputRef.current?.focus(), 150);
      return () => clearTimeout(t);
    }
  }, [searchOpen]);

  // Close dropdown/notifications when clicking outside the header
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDarkMode(!darkMode);
  };

  return (
    <>
      {/* Scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-0.5 origin-left z-60 bg-linear-to-r from-cyan-400 via-sky-400 to-blue-600"
      />

      <motion.header
        ref={navRef}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 left-0 w-full z-50 px-4"
      >
        <motion.div
          layout
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={`max-w-7xl mx-auto rounded-2xl transition-colors duration-500 ${
            isSticky
              ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-2xl border border-black/10 dark:border-white/10 shadow-2xl shadow-cyan-500/10"
              : "bg-white/60 dark:bg-slate-950/40 backdrop-blur-xl border border-black/5 dark:border-white/5"
          }`}
        >
          <div
            className={`px-8 flex items-center justify-between transition-all duration-500 ${
              isSticky ? "h-16" : "h-20"
            }`}
          >
            {/* Logo */}
            <Link
              to="home"
              smooth
              duration={700}
              className="cursor-pointer flex items-center gap-3 group"
            >
              <div className="relative w-11 h-11 shrink-0">
                <motion.div
                  aria-hidden
                  className="absolute -inset-1 rounded-2xl opacity-70 blur-[6px]"
                  style={{
                    background:
                      "conic-gradient(from 0deg, #22d3ee, #3b82f6, #06b6d4, #22d3ee)",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                />

                <motion.div
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  className="relative w-11 h-11 rounded-xl bg-linear-to-br from-cyan-400 via-sky-500 to-blue-600 flex items-center justify-center font-black text-white shadow-lg overflow-hidden"
                >
                  <motion.span
                    initial={{ y: 0 }}
                    whileHover={{ y: -30 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="relative z-10"
                  >
                    T
                  </motion.span>

                  <motion.span
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-tr from-transparent via-white/40 to-transparent -translate-x-full"
                    whileHover={{ translateX: "100%" }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  />
                </motion.div>

                <motion.span
                  aria-hidden
                  className="absolute w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_6px_2px_rgba(34,211,238,0.8)]"
                  style={{ top: "50%", left: "50%" }}
                  animate={{
                    x: [0, 20, 0, -20, 0],
                    y: [-20, 0, 20, 0, -20],
                    opacity: [1, 0.6, 1, 0.6, 1],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>

              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: 24 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="text-2xl font-extrabold uppercase italic tracking-[0.08em] font-mono"
                >
                  <span className="bg-linear-to-r from-cyan-500 via-sky-500 to-blue-600 dark:from-cyan-400 dark:via-sky-400 dark:to-blue-500 bg-clip-text text-transparent bg-size-[200%_auto] group-hover:animate-[gradient-x_2s_ease_infinite]">
                    Teyzix
                  </span>
                  <span className="text-slate-900 dark:text-white not-italic tracking-normal font-black">
                    Core
                  </span>
                </motion.h2>
              </div>
            </Link>

            {/* Desktop Menu */}
            <motion.nav
              variants={listVariants}
              initial="hidden"
              animate="show"
              className="hidden lg:flex items-center bg-black/5 dark:bg-white/5 rounded-full px-3 py-2 border border-black/10 dark:border-white/10 backdrop-blur-xl"
            >
              {navLinks.map((item) => (
                <motion.div
                  key={item.name}
                  variants={itemVariants}
                  className="relative"
                  onMouseEnter={() => item.dropdown && setOpenDropdown(item.name)}
                  onMouseLeave={() => item.dropdown && setOpenDropdown(null)}
                >
                  {item.dropdown ? (
                    <>
                      <FillLink active={activeLink === item.to}>
                        <span className="flex items-center gap-1">
                          {item.name}
                          <motion.span
                            animate={{ rotate: openDropdown === item.name ? 180 : 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <HiChevronDown size={14} />
                          </motion.span>
                        </span>
                      </FillLink>

                      <AnimatePresence>
                        {openDropdown === item.name && (
                          <motion.div
                            variants={dropdownVariants}
                            initial="hidden"
                            animate="show"
                            exit="exit"
                            className="absolute left-1/2 top-full mt-3 w-80 -translate-x-1/2 rounded-2xl border border-black/10 dark:border-white/10 bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl shadow-2xl shadow-cyan-500/10 p-3"
                          >
                            {item.dropdown.map((sub) => (
                              <Link
                                key={sub.name}
                                to={sub.to}
                                smooth
                                duration={700}
                                offset={-90}
                                onClick={() => setOpenDropdown(null)}
                                className="group/sub flex flex-col gap-0.5 rounded-xl px-4 py-3 cursor-pointer hover:bg-cyan-500/10 transition-colors duration-200"
                              >
                                <span className="font-semibold text-slate-900 dark:text-white group-hover/sub:text-cyan-500 transition-colors">
                                  {sub.name}
                                </span>
                                <span className="text-sm text-slate-500 dark:text-slate-400">
                                  {sub.desc}
                                </span>
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={item.to}
                      spy
                      smooth
                      duration={700}
                      offset={-90}
                      onSetActive={() => setActiveLink(item.to)}
                    >
                      <FillLink active={activeLink === item.to}>{item.name}</FillLink>
                    </Link>
                  )}
                </motion.div>
              ))}
            </motion.nav>

            {/* Right */}
            <div className="hidden lg:flex items-center gap-4 pl-2">
              {/* Search trigger */}
              <motion.button
                aria-label="Search"
                whileTap={{ scale: 0.9 }}
                onClick={() => setSearchOpen(true)}
                className="relative w-11 h-11 mx-0.5 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 flex items-center justify-center hover:bg-cyan-500/10 text-slate-700 dark:text-slate-300"
              >
                <HiOutlineSearch size={19} />
              </motion.button>

              {/* Notifications */}
              <div className="relative">
                <motion.button
                  aria-label="Notifications"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setNotifOpen((v) => !v);
                    setNotifCount(0);
                  }}
                  className="relative w-11 h-11 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 flex items-center justify-center hover:bg-cyan-500/10 text-slate-700 dark:text-slate-300"
                >
                  <HiOutlineBell size={19} />
                  {notifCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-cyan-500 text-[10px] font-bold text-white shadow-lg"
                    >
                      {notifCount}
                    </motion.span>
                  )}
                </motion.button>

                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      className="absolute right-0 top-full mt-3 w-72 rounded-2xl border border-black/10 dark:border-white/10 bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl shadow-2xl shadow-cyan-500/10 p-3"
                    >
                      <p className="px-2 pb-2 text-sm font-semibold text-slate-900 dark:text-white">
                        Notifications
                      </p>
                      {[
                        "Your workspace was upgraded to Pro",
                        "New integration: Slack is live",
                        "Weekly usage report is ready",
                      ].map((n, i) => (
                        <div
                          key={i}
                          className="rounded-xl px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-cyan-500/10 transition-colors cursor-pointer"
                        >
                          {n}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Theme toggle */}
              <motion.button
                aria-label="Toggle theme"
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="relative w-11 h-11 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 flex items-center justify-center overflow-hidden hover:bg-cyan-500/10"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {darkMode ? (
                    <motion.span
                      key="sun"
                      initial={{ rotate: -90, opacity: 0, scale: 0.4 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 90, opacity: 0, scale: 0.4 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <HiOutlineSun className="text-yellow-400" size={20} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ rotate: 90, opacity: 0, scale: 0.4 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -90, opacity: 0, scale: 0.4 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <HiOutlineMoon className="text-slate-700" size={20} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>

            {/* Mobile controls */}
            <div className="lg:hidden flex items-center gap-3">
              <motion.button
                aria-label="Search"
                whileTap={{ scale: 0.9 }}
                onClick={() => setSearchOpen(true)}
                className="w-9 h-9 mr-1 flex items-center justify-center text-slate-900 dark:text-white"
              >
                <HiOutlineSearch size={22} />
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="relative w-9 h-9 flex items-center justify-center text-slate-900 dark:text-white"
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <HiOutlineX size={28} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="open"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <HiOutlineMenuAlt3 size={28} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden overflow-hidden border-t border-black/10 dark:border-white/10 backdrop-blur-2xl bg-white/95 dark:bg-slate-950/95 rounded-b-2xl"
              >
                <motion.div
                  variants={listVariants}
                  initial="hidden"
                  animate="show"
                  className="p-6 space-y-2 max-h-[70vh] overflow-y-auto"
                >
                  {navLinks.map((item) => (
                    <motion.div key={item.name} variants={mobileItemVariants}>
                      {item.dropdown ? (
                        <div>
                          <button
                            onClick={() =>
                              setOpenMobileDropdown(
                                openMobileDropdown === item.name ? null : item.name
                              )
                            }
                            className="w-full flex items-center justify-between rounded-xl px-4 py-3 text-slate-600 dark:text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300"
                          >
                            {item.name}
                            <motion.span
                              animate={{
                                rotate: openMobileDropdown === item.name ? 180 : 0,
                              }}
                              transition={{ duration: 0.25 }}
                            >
                              <HiChevronDown size={16} />
                            </motion.span>
                          </button>

                          <AnimatePresence>
                            {openMobileDropdown === item.name && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden pl-4"
                              >
                                {item.dropdown.map((sub) => (
                                  <Link
                                    key={sub.name}
                                    to={sub.to}
                                    smooth
                                    duration={700}
                                    offset={-80}
                                    onClick={() => {
                                      setIsOpen(false);
                                      setOpenMobileDropdown(null);
                                    }}
                                    className="block rounded-xl px-4 py-2 text-sm text-slate-500 dark:text-slate-400 hover:bg-cyan-500/10 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300"
                                  >
                                    {sub.name}
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          to={item.to}
                          smooth
                          duration={700}
                          offset={-80}
                          onClick={() => setIsOpen(false)}
                          className="block rounded-xl px-4 py-3 text-slate-600 dark:text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300"
                        >
                          {item.name}
                        </Link>
                      )}
                    </motion.div>
                  ))}

                  <motion.button
                    variants={mobileItemVariants}
                    onClick={toggleTheme}
                    className="w-full rounded-xl border border-black/10 dark:border-white/10 py-3 text-slate-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition"
                  >
                    {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
                  </motion.button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.header>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-70 flex items-start justify-center bg-black/50 backdrop-blur-sm pt-32 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-slate-950 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-black/10 dark:border-white/10">
                <HiOutlineSearch size={20} className="text-slate-400 shrink-0" />
                <input
                  ref={searchInputRef}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pages, docs, features..."
                  className="w-full bg-transparent outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
                />
                <kbd className="hidden sm:block text-xs text-slate-400 border border-black/10 dark:border-white/10 rounded px-1.5 py-0.5">
                  Esc
                </kbd>
              </div>
              <div className="p-2 max-h-72 overflow-y-auto">
                {navLinks
                  .filter((l) =>
                    l.name.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((l) => (
                    <Link
                      key={l.name}
                      to={l.to}
                      smooth
                      duration={700}
                      offset={-90}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3 text-slate-600 dark:text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors"
                    >
                      {l.name}
                    </Link>
                  ))}
                {navLinks.filter((l) =>
                  l.name.toLowerCase().includes(searchQuery.toLowerCase())
                ).length === 0 && (
                  <p className="px-4 py-6 text-center text-sm text-slate-400">
                    No results for "{searchQuery}"
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
