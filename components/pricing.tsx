"use client"

import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    description: "Perfect for small teams",
    price: 49,
    features: [
      "Up to 100 automations",
      "10 workflow templates",
      "Basic integrations",
      "Email support",
      "99.5% uptime SLA",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    description: "For growing companies",
    price: 149,
    features: [
      "Unlimited automations",
      "100+ workflow templates",
      "Advanced integrations",
      "Priority support",
      "99.95% uptime SLA",
      "Team collaboration",
      "Advanced analytics",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For large-scale operations",
    price: "Custom",
    features: [
      "Everything in Pro",
      "Custom integrations",
      "24/7 dedicated support",
      "99.99% uptime SLA",
      "Advanced security",
      "Custom workflows",
      "On-premise option",
    ],
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-500/10 to-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-balance">
            Simple, Transparent
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">Pricing</span>
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Choose the perfect plan for your team. Scale as you grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl transition-all duration-300 overflow-hidden group ${
                plan.highlighted
                  ? "md:scale-105 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-2 border-cyan-400/60 shadow-2xl shadow-cyan-500/30"
                  : "bg-white/5 border border-white/10 hover:border-cyan-400/30 hover:bg-white/10"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
                  Most Popular
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2 text-foreground">{plan.name}</h3>
                <p className="text-foreground/60 text-sm mb-6">{plan.description}</p>

                <div className="mb-8">
                  {typeof plan.price === "number" ? (
                    <>
                      <span className="text-5xl font-bold text-foreground">${plan.price}</span>
                      <span className="text-foreground/60 ml-2">/month</span>
                    </>
                  ) : (
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  )}
                </div>

                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 mb-8 ${
                    plan.highlighted
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/40 hover:shadow-xl"
                      : "bg-white/10 border border-white/20 hover:border-cyan-400/50 text-foreground hover:bg-white/20"
                  }`}
                >
                  {plan.price === "Custom" ? "Talk to Sales" : "Get Started"}
                </button>

                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                      <span className="text-foreground/80 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
