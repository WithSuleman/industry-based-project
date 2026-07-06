import React, { useState } from "react";
import {
  ShieldCheck,
  BarChart3,
  Workflow,
  BrainCircuit,
  Cloud,
  Zap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    icon: <Workflow size={34} />,
    title: "Workflow Automation",
    description:
      "Automate repetitive tasks with intelligent workflows and save hours every week.",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=900",
    features: [
      "Drag & Drop Builder",
      "Unlimited Automations",
      "Real-Time Triggers",
      "Cloud Sync",
    ],
  },

  {
    id: 2,
    icon: <BarChart3 size={34} />,
    title: "Advanced Analytics",
    description:
      "Track every customer interaction using beautiful dashboards and live insights.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900",
    features: [
      "Live Reports",
      "Custom Dashboards",
      "Conversion Tracking",
      "Revenue Insights",
    ],
  },

  {
    id: 3,
    icon: <BrainCircuit size={34} />,
    title: "AI Assistant",
    description:
      "Generate reports, summarize data and automate customer support using AI.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900",
    features: [
      "Smart Suggestions",
      "Content Generation",
      "AI Chat",
      "Task Automation",
    ],
  },

  {
    id: 4,
    icon: <ShieldCheck size={34} />,
    title: "Enterprise Security",
    description:
      "Protect your organization with enterprise-grade security and encryption.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
    features: [
      "256-bit Encryption",
      "SSO Login",
      "Cloud Backup",
      "SOC Compliance",
    ],
  },

  {
    id: 5,
    icon: <Cloud size={34} />,
    title: "Cloud Infrastructure",
    description:
      "Deploy globally with ultra-fast cloud infrastructure and CDN acceleration.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900",
    features: [
      "Global CDN",
      "99.99% Uptime",
      "Auto Scaling",
      "Edge Servers",
    ],
  },

  {
    id: 6,
    icon: <Zap size={34} />,
    title: "Lightning Performance",
    description:
      "Experience ultra-fast loading speeds with optimized infrastructure.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900",
    features: [
      "Instant Loading",
      "Caching",
      "Image Optimization",
      "Performance Reports",
    ],
  },
];

export default function ProductShowcase() {
  const [active, setActive] = useState(products[0]);

  return (
    <section
      id="products"
      className="relative py-28 bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-black dark:text-white overflow-hidden"
    >
      {/* Background Blur */}

      <div className="absolute w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full top-10 left-0"></div>

      <div className="absolute w-96 h-96 bg-cyan-500/20 blur-[120px] rounded-full bottom-0 right-0"></div>

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <span className="px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            PRODUCT EXPERIENCE
          </span>

          <h2 className="text-5xl font-bold mt-6">
            Everything You Need
            <br />
            <span className="text-cyan-400">
              To Grow Faster
            </span>
          </h2>

          <p className="text-slate-500 dark:text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Powerful modules designed for startups, agencies and modern SaaS
            companies. Everything connected inside one beautiful platform.
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}

          <div className="grid sm:grid-cols-2 gap-6">

            {products.map((item, index) => (

              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * .08 }}
                viewport={{ once: true }}
                onMouseEnter={() => setActive(item)}
                className={`cursor-pointer rounded-3xl p-6 border transition-all duration-300

                ${
                  active.id === item.id
                    ? "bg-cyan-500 text-black border-cyan-400 scale-105"
                    : "bg-black/5 border-black/10 hover:border-cyan-500 hover:bg-black/10 dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10"
                }`}
              >

                <div className="mb-5">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold">
                  {item.title}
                </h3>

                <p
                  className={`mt-3 ${
                    active.id === item.id
                      ? "text-black/80"
                      : "text-slate-500 dark:text-gray-400"
                  }`}
                >
                  {item.description}
                </p>

              </motion.div>

            ))}

          </div>

          {/* RIGHT */}

          <motion.div
            key={active.id}
            initial={{ opacity: 0, scale: .9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: .4 }}
            className="bg-black/5 rounded-3xl border border-black/10 dark:bg-white/5 dark:border-white/10 backdrop-blur-xl overflow-hidden"
          >

            <img
              src={active.image}
              alt={active.title}
              className="w-full h-72 object-cover"
            />

            <div className="p-8">

              <h3 className="text-3xl font-bold mb-4">
                {active.title}
              </h3>

              <p className="text-slate-500 dark:text-gray-400 mb-8">
                {active.description}
              </p>

              <div className="grid grid-cols-2 gap-4">

                {active.features.map((feature) => (

                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >

                    <CheckCircle2
                      size={20}
                      className="text-cyan-400"
                    />

                    <span>{feature}</span>

                  </div>

                ))}

              </div>

              <button className="mt-10 flex items-center gap-3 px-7 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition">

                Explore Product

                <ArrowRight size={20} />

              </button>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}