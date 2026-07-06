 const pricingPlans = [
  {
    name: "Starter",
    icon: "sparkles",
    monthly: 19,
    yearly: 15,
    description: "Perfect for freelancers, students and startups.",
    button: "Start Free",
    popular: false,
    features: [
      "Unlimited Projects",
      "5 Team Members",
      "Basic Analytics",
      "Email Support",
      "Community Access",
    ],
  },

  {
    name: "Professional",
    icon: "rocket",
    monthly: 49,
    yearly: 39,
    description: "Best choice for growing businesses and agencies.",
    button: "Get Started",
    popular: true,
    features: [
      "Unlimited Everything",
      "50 Team Members",
      "Advanced Analytics",
      "Priority Support",
      "API Access",
      "Workflow Automation",
    ],
  },

  {
    name: "Enterprise",
    icon: "crown",
    monthly: 99,
    yearly: 79,
    description: "Powerful solutions for large organizations.",
    button: "Contact Sales",
    popular: false,
    features: [
      "Unlimited Teams",
      "Dedicated Success Manager",
      "Custom API",
      "24/7 Premium Support",
      "SSO Authentication",
      "Advanced Security",
      "Custom Integrations",
    ],
  },
];

export default pricingPlans;