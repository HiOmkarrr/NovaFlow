"use client"

import { Zap, Shield, Brain, Workflow, BarChart3, Puzzle } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Process workflows 10x faster with intelligent automation and real-time execution.",
  },
  {
    icon: Brain,
    title: "AI-Powered",
    description: "Machine learning algorithms that understand and adapt to your specific workflow patterns.",
  },
  {
    icon: Shield,
    title: "Enterprise Secure",
    description: "Bank-level encryption and compliance with all major security standards.",
  },
  {
    icon: Workflow,
    title: "No-Code Setup",
    description: "Build complex automations with an intuitive drag-and-drop interface.",
  },
  {
    icon: BarChart3,
    title: "Real Analytics",
    description: "Track performance metrics and optimize workflows with detailed insights.",
  },
  {
    icon: Puzzle,
    title: "Deep Integration",
    description: "Connect with 500+ apps and services seamlessly.",
  },
]

export default function Features() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-500/10 to-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-balance">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
              Powerful Features
            </span>
            <br />
            Designed for Scale
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto text-balance">
            Everything you need to automate, integrate, and scale your operations effortlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:bg-white/10 hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/10 group-hover:to-blue-500/10 transition-all duration-300" />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-cyan-400" />
                </div>

                <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-cyan-300 transition-colors">
                  {feature.title}
                </h3>

                <p className="text-foreground/60 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
