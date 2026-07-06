import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaLinkedin,
  FaTwitter,
  FaGithub,
  FaCheck,
  FaSpinner,
  FaUser,
  FaBuilding,
} from "react-icons/fa";

/* ---------------------------------------------------
   Field: floating-label input/textarea with animated
   focus border, live validation state, and error shake.
--------------------------------------------------- */
const Field = ({
  as = "input",
  type = "text",
  label,
  icon: Icon,
  value,
  onChange,
  error,
  optional,
}) => {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;
  const Component = as;

  return (
    <div className="relative">
      <motion.div
        animate={error ? { x: [0, -8, 8, -6, 6, -2, 2, 0] } : { x: 0 }}
        transition={{ duration: 0.45 }}
        className="relative"
      >
        <div
          className={`flex items-center gap-3 rounded-xl border px-4 transition-colors duration-300 ${
            error
              ? "border-rose-400/70 bg-rose-500/5"
              : focused
              ? "border-cyan-400 bg-white dark:bg-white/[0.06]"
              : "border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03]"
          }`}
        >
          <Icon
            className={`shrink-0 transition-colors duration-300 ${
              error
                ? "text-rose-400"
                : focused
                ? "text-cyan-500"
                : "text-slate-400 dark:text-slate-500"
            }`}
            size={15}
          />

          <div className="relative flex-1 pt-5 pb-2">
            <motion.label
              initial={false}
              animate={
                isActive
                  ? { y: -14, scale: 0.78, opacity: 1 }
                  : { y: 0, scale: 1, opacity: 0.6 }
              }
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 origin-left text-slate-500 dark:text-slate-400"
            >
              {label}
              {optional && (
                <span className="ml-1 text-slate-400 dark:text-slate-600">
                  (optional)
                </span>
              )}
            </motion.label>

            <Component
              type={as === "input" ? type : undefined}
              rows={as === "textarea" ? 4 : undefined}
              value={value}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onChange={onChange}
              className="w-full resize-none bg-transparent text-slate-900 dark:text-white outline-none"
            />
          </div>
        </div>

        {/* animated focus underline */}
        <motion.div
          initial={false}
          animate={{ scaleX: focused ? 1 : 0, opacity: focused ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ originX: 0.5 }}
          className="absolute -bottom-px left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500"
        />
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            className="mt-1.5 pl-1 text-xs font-medium text-rose-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const timeoutRef = useRef(null);

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Email address is required.";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!form.message.trim()) next.message = "Tell us a little about the project.";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0 || status === "sending") return;

    setStatus("sending");
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", company: "", message: "" });
      timeoutRef.current = setTimeout(() => setStatus("idle"), 4000);
    }, 1100);
  };

  const contactCards = [
    {
      icon: FaMapMarkerAlt,
      label: "Office",
      value: "Silicon Valley, California",
      color: "from-cyan-400 to-cyan-600",
    },
    {
      icon: FaPhoneAlt,
      label: "Phone",
      value: "+1 (234) 567-8901",
      color: "from-indigo-400 to-indigo-600",
    },
    {
      icon: FaEnvelope,
      label: "Email",
      value: "hello@saasflow.com",
      color: "from-blue-400 to-blue-600",
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-24 dark:bg-[#0b1120]"
    >
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[140px]"
        />
        <motion.div
          animate={{ opacity: [0.8, 0.5, 0.8] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-[140px]"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-500 dark:text-cyan-400">
            CONTACT US
          </span>
          <h2 className="mt-6 text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
            Let&apos;s Build Something Amazing
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-500 dark:text-gray-400">
            Tell us about your project and a member of our engineering team
            will follow up within one business day.
          </p>
        </motion.div>

        <div className="grid gap-14 lg:grid-cols-2">
          {/* Left column */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Live status - signature element */}
            <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-black/5 px-5 py-4 dark:border-white/10 dark:bg-white/5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <p className="text-sm text-slate-600 dark:text-gray-300">
                Our team is online now &middot;{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  avg. reply time 2 hrs
                </span>
              </p>
            </div>

            <div className="rounded-3xl border border-black/10 bg-black/5 p-8 backdrop-blur-lg dark:border-white/10 dark:bg-white/5">
              <h3 className="mb-8 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                Contact Information
              </h3>

              <div className="space-y-7">
                {contactCards.map(({ icon: Icon, label, value, color }) => (
                  <motion.div
                    key={label}
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex items-center gap-5"
                  >
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${color} shadow-lg shadow-cyan-500/10 transition-transform duration-300`}
                    >
                      <Icon className="text-xl text-white" />
                    </div>
                    <div>
                      <p className="text-slate-500 dark:text-gray-400">
                        {label}
                      </p>
                      <h4 className="font-medium text-slate-900 dark:text-white">
                        {value}
                      </h4>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12">
                <h4 className="mb-5 font-semibold text-slate-900 dark:text-white">
                  Follow Us
                </h4>
                <div className="flex gap-4">
                  {[FaGithub, FaTwitter, FaLinkedin].map((Icon, index) => (
                    <motion.a
                      key={index}
                      whileHover={{ scale: 1.15, rotate: 8, y: -3 }}
                      whileTap={{ scale: 0.92 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      href="#"
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-black/10 text-slate-900 transition-colors duration-300 hover:bg-cyan-500 hover:text-white dark:bg-white/10 dark:text-white"
                    >
                      <Icon />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column - form */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-black/10 bg-black/5 p-8 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 sm:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Full name"
                  icon={FaUser}
                  value={form.name}
                  onChange={update("name")}
                  error={errors.name}
                />
                <Field
                  label="Email address"
                  type="email"
                  icon={FaEnvelope}
                  value={form.email}
                  onChange={update("email")}
                  error={errors.email}
                />
              </div>

              <Field
                label="Company"
                icon={FaBuilding}
                value={form.company}
                onChange={update("company")}
                optional
              />

              <Field
                as="textarea"
                label="Tell us about your project"
                icon={FaEnvelope}
                value={form.message}
                onChange={update("message")}
                error={errors.message}
              />

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={status === "idle" ? { scale: 1.02 } : {}}
                whileTap={status === "idle" ? { scale: 0.97 } : {}}
                className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 py-4 text-lg font-semibold text-white shadow-lg transition-shadow duration-300 hover:shadow-cyan-500/40 disabled:cursor-not-allowed disabled:opacity-80"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {status === "idle" && (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center gap-2"
                    >
                      Send Message <span aria-hidden>&rarr;</span>
                    </motion.span>
                  )}
                  {status === "sending" && (
                    <motion.span
                      key="sending"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center gap-2"
                    >
                      <FaSpinner className="animate-spin" /> Sending&hellip;
                    </motion.span>
                  )}
                  {status === "sent" && (
                    <motion.span
                      key="sent"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className="flex items-center gap-2"
                    >
                      <FaCheck /> Message sent
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <AnimatePresence>
                {status === "sent" && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -8, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-600 dark:text-emerald-300"
                  >
                    <FaCheck className="shrink-0" />
                    <p className="text-sm">
                      Thanks for reaching out — we&apos;ll be in touch within
                      one business day.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;