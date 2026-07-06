import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  X,
  ChevronDown,
  ShieldCheck,
  Zap,
  Cloud,
  Lock,
  BarChart3,
  Users,
  Globe,
  Cpu,
  Sparkles,
} from "lucide-react";

const comparisonData = [
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description: "Powerful cloud architecture designed for modern SaaS businesses.",
    features: [
      { feature: "Global CDN", starter: true, pro: true, enterprise: true },
      { feature: "Unlimited Storage", starter: false, pro: true, enterprise: true },
      { feature: "Auto Scaling", starter: false, pro: true, enterprise: true },
    ],
  },
  {
    icon: ShieldCheck,
    title: "Security",
    description: "Enterprise-grade protection for your applications and customers.",
    features: [
      { feature: "SSL Security", starter: true, pro: true, enterprise: true },
      { feature: "2FA Authentication", starter: false, pro: true, enterprise: true },
      { feature: "Advanced Firewall", starter: false, pro: false, enterprise: true },
    ],
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Real-time insights to grow your business faster.",
    features: [
      { feature: "Basic Reports", starter: true, pro: true, enterprise: true },
      { feature: "Advanced Dashboard", starter: false, pro: true, enterprise: true },
      { feature: "AI Predictions", starter: false, pro: false, enterprise: true },
    ],
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Collaborate with your team efficiently.",
    features: [
      { feature: "Invite Members", starter: true, pro: true, enterprise: true },
      { feature: "Unlimited Team", starter: false, pro: true, enterprise: true },
      { feature: "Role Permissions", starter: false, pro: false, enterprise: true },
    ],
  },
];

const plans = [
  { title: "Starter", accent: "text-slate-600 dark:text-slate-300", highlight: false },
  { title: "Professional", accent: "text-cyan-600 dark:text-cyan-400", highlight: true },
  { title: "Enterprise", accent: "text-blue-600 dark:text-blue-400", highlight: false },
];

// Stagger for row reveal inside an opened accordion panel
const rowContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const rowItem = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
};

// Animated check / cross swap
const StatusIcon = ({ value, size = 22 }) => (
  <AnimatePresence mode="wait" initial={false}>
    {value ? (
      <motion.span
        key="check"
        initial={{ scale: 0, rotate: -90, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-cyan-500/10 text-cyan-500 dark:text-cyan-400"
      >
        <Check size={size - 6} strokeWidth={3} />
      </motion.span>
    ) : (
      <motion.span
        key="x"
        initial={{ scale: 0, rotate: 90, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-400/10 text-slate-400 dark:text-slate-600"
      >
        <X size={size - 6} strokeWidth={3} />
      </motion.span>
    )}
  </AnimatePresence>
);

export default function FeatureComparison() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="features"
      className="relative overflow-hidden py-28 bg-linear-to-b from-white to-slate-100 dark:from-slate-950 dark:to-slate-900"
    >
      {/* Ambient background blobs — matches Hero's visual language */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -left-20 w-100 h-100 bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-20 -right-20 w-100 h-100 bg-blue-500/10 blur-[140px] rounded-full pointer-events-none"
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
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-sm font-semibold"
          >
            <Sparkles size={16} />
            PRODUCT COMPARISON
          </motion.span>

          <h2 className="mt-6 text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Compare Every{" "}
            <span className="bg-linear-to-r from-cyan-400 via-sky-500 to-blue-600 bg-clip-text text-transparent">
              Powerful Feature
            </span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-600 dark:text-slate-400 leading-8">
            Everything you need to build, scale and manage modern SaaS products.
            Explore every capability available across all plans.
          </p>
        </motion.div>

        {/* Plans header row (desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="hidden lg:grid grid-cols-4 gap-4 mb-8"
        >
          <div />
          {plans.map((plan) => (
            <motion.div
              key={plan.title}
              whileHover={{ y: -4 }}
              className={`relative rounded-2xl p-6 text-center border transition-colors duration-300 ${
                plan.highlight
                  ? "bg-linear-to-b from-cyan-500/10 to-transparent border-cyan-500/30 shadow-lg shadow-cyan-500/10"
                  : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-md"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-linear-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold shadow-md">
                  Most Popular
                </span>
              )}
              <h3 className={`text-xl font-bold ${plan.accent}`}>{plan.title}</h3>
            </motion.div>
          ))}
        </motion.div>

        {/* Comparison accordion */}
        <div className="space-y-5">
          {comparisonData.map((item, index) => {
            const Icon = item.icon;
            const isOpen = open === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className={`overflow-hidden rounded-3xl border bg-white dark:bg-slate-800 shadow-xl transition-colors duration-300 ${
                  isOpen
                    ? "border-cyan-400/50 shadow-cyan-500/10"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {/* Header */}
                <button
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  className="w-full flex justify-between items-center p-7 group"
                >
                  <div className="flex items-center gap-5">
                    <motion.div
                      animate={{
                        scale: isOpen ? 1.08 : 1,
                        rotate: isOpen ? 360 : 0,
                      }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                        isOpen
                          ? "bg-linear-to-br from-cyan-500 to-blue-600"
                          : "bg-cyan-100 dark:bg-cyan-900/30"
                      }`}
                    >
                      <Icon
                        className={isOpen ? "text-white" : "text-cyan-600 dark:text-cyan-400"}
                        size={28}
                      />
                    </motion.div>

                    <div className="text-left">
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400 mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors duration-300 ${
                      isOpen
                        ? "border-cyan-400 text-cyan-500"
                        : "border-slate-300 dark:border-slate-600 text-slate-500 group-hover:border-cyan-400 group-hover:text-cyan-500"
                    }`}
                  >
                    <ChevronDown size={18} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      {/* Desktop table */}
                      <motion.div
                        variants={rowContainer}
                        initial="hidden"
                        animate="show"
                        className="hidden lg:block"
                      >
                        {item.features.map((feature) => (
                          <motion.div
                            key={feature.feature}
                            variants={rowItem}
                            className="grid grid-cols-4 border-t border-slate-200 dark:border-slate-700 hover:bg-cyan-500/3 transition-colors duration-200"
                          >
                            <div className="p-6 font-semibold text-slate-700 dark:text-slate-200">
                              {feature.feature}
                            </div>

                            {[feature.starter, feature.pro, feature.enterprise].map(
                              (value, i) => (
                                <div key={i} className="flex justify-center items-center p-6">
                                  <StatusIcon value={value} />
                                </div>
                              )
                            )}
                          </motion.div>
                        ))}
                      </motion.div>

                      {/* Mobile cards */}
                      <motion.div
                        variants={rowContainer}
                        initial="hidden"
                        animate="show"
                        className="lg:hidden p-6 space-y-6"
                      >
                        {item.features.map((feature) => (
                          <motion.div
                            key={feature.feature}
                            variants={rowItem}
                            className="rounded-xl border border-slate-200 dark:border-slate-700 p-5"
                          >
                            <h4 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">
                              {feature.feature}
                            </h4>
                            <div className="space-y-3">
                              <PlanRow title="Starter" value={feature.starter} />
                              <PlanRow title="Professional" value={feature.pro} />
                              <PlanRow title="Enterprise" value={feature.enterprise} />
                            </div>
                          </motion.div>
                        ))}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom stat cards */}
        <div className="grid md:grid-cols-4 gap-6 mt-20">
          <StatCard icon={<Zap />} title="99.99%" text="Platform Uptime" delay={0} />
          <StatCard icon={<Cpu />} title="500+" text="API Integrations" delay={0.08} />
          <StatCard icon={<Lock />} title="AES-256" text="Encrypted Security" delay={0.16} />
          <StatCard icon={<Globe />} title="120+" text="Countries Supported" delay={0.24} />
        </div>
      </div>
    </section>
  );
}

function PlanRow({ title, value }) {
  return (
    <div className="flex justify-between items-center">
      <span className="font-medium text-slate-700 dark:text-slate-300">{title}</span>
      <StatusIcon value={value} size={20} />
    </div>
  );
}

function StatCard({ icon, title, text, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, borderColor: "rgba(34,211,238,0.5)" }}
      className="rounded-2xl bg-white dark:bg-slate-800 border border-transparent shadow-xl p-8 text-center"
    >
      <motion.div
        whileHover={{ scale: 1.15, rotate: 8 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="flex justify-center text-cyan-600 dark:text-cyan-400 mb-5"
      >
        {icon}
      </motion.div>

      <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-slate-500 dark:text-slate-400">{text}</p>
    </motion.div>
  );
}