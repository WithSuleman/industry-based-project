import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-scroll";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowRight,
  ArrowUp,
} from "lucide-react";

import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

const footerLinks = {
  Product: ["Features", "Pricing", "Integrations", "API", "Roadmap"],
  Company: ["About", "Careers", "Blog", "Press", "Contact"],
  Resources: [
    "Documentation",
    "Help Center",
    "Community",
    "Privacy Policy",
    "Terms of Service",
  ],
};

const socialLinks = [
  { icon: FaFacebookF, href: "#" },
  { icon: FaTwitter, href: "#" },
  { icon: FaLinkedinIn, href: "#" },
  { icon: FaGithub, href: "#" },
  { icon: FaInstagram, href: "#" },
];

// Floating "back to home" button — appears after scrolling down
const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <Link to="home" smooth duration={800} offset={0}>
          <motion.button
            aria-label="Back to home"
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 30 }}
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="fixed bottom-8 right-8 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-br from-cyan-500 to-blue-600 text-white shadow-xl shadow-cyan-500/40 overflow-hidden group"
          >
            {/* pulsing ring */}
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-full bg-cyan-400"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.span
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <ArrowUp size={22} strokeWidth={2.5} />
            </motion.span>

            {/* sheen sweep on hover */}
            <motion.span
              aria-hidden
              className="absolute inset-0 bg-white/25 -translate-x-full"
              whileHover={{ translateX: "100%" }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />
          </motion.button>
        </Link>
      )}
    </AnimatePresence>
  );
};

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white text-slate-600 dark:bg-slate-950 dark:text-gray-300">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-20 h-72 w-72 rounded-full bg-indigo-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20">
        {/* Top Section */}
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Brand */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black  text-slate-900 dark:text-white">
              TEYZIX<span className="text-cyan-500  dark:text-cyan-400">CORE</span>
            </h2>

            <p className="mt-5 max-w-md leading-7 text-slate-500 dark:text-gray-400">
              Build, launch and scale your startup with an all-in-one SaaS
              platform designed for modern businesses. Fast, secure and built
              for growth.
            </p>

            {/* Contact */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="text-cyan-500 dark:text-cyan-400" size={18} />
                <span>hello@saasflow.com</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-cyan-500 dark:text-cyan-400" size={18} />
                <span>+1 (800) 123-4567</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="text-cyan-500 dark:text-cyan-400" size={18} />
                <span>San Francisco, California</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-8 flex gap-4">
              {socialLinks.map((item, index) => {
                const Icon = item.icon;

                return (
                  <a
                    key={index}
                    href={item.href}
                    className="group flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-black/5 dark:border-white/10 dark:bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500 hover:bg-cyan-500 hover:shadow-lg hover:shadow-cyan-500/30"
                  >
                    <Icon className="text-lg text-slate-700 dark:text-white transition-transform duration-300 group-hover:scale-110 group-hover:text-white" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links], i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h3 className="mb-6 text-lg font-semibold text-slate-900 dark:text-white">
                {title}
              </h3>

              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="group flex items-center gap-2 transition hover:text-cyan-500 dark:hover:text-cyan-400"
                    >
                      <ArrowRight
                        size={14}
                        className="opacity-0 transition group-hover:opacity-100"
                      />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          className="mt-20 rounded-3xl border border-black/10 bg-black/5 p-8 backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white">
                Stay Updated
              </h3>

              <p className="mt-2 text-slate-500 dark:text-gray-400">
                Subscribe to receive product updates, tips and exclusive news.
              </p>
            </div>

            <form className="flex w-full max-w-xl">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-l-xl border border-black/10 bg-slate-100 px-5 py-4 text-slate-900 outline-none placeholder:text-slate-400 focus:border-cyan-500 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:placeholder:text-gray-500"
              />

              <button
                type="submit"
                className="flex items-center gap-2 rounded-r-xl bg-cyan-500 px-7 font-semibold text-white transition hover:bg-cyan-600"
              >
                Subscribe
                <Send size={18} />
              </button>
            </form>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="my-10 h-px bg-black/10 dark:bg-white/10" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-slate-400 dark:text-gray-500">
            © {new Date().getFullYear()} SaaSFlow. All Rights Reserved.
          </p>

          <div className="flex gap-8 text-sm">
            <a href="#" className="transition hover:text-cyan-500 dark:hover:text-cyan-400">
              Privacy
            </a>

            <a href="#" className="transition hover:text-cyan-500 dark:hover:text-cyan-400">
              Terms
            </a>

            <a href="#" className="transition hover:text-cyan-500 dark:hover:text-cyan-400">
              Cookies
            </a>
          </div>
        </div>
      </div>

      {/* Floating back-to-home button */}
      <BackToTop />
    </footer>
  );
}

export default Footer;