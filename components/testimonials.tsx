"use client"

import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "VP of Operations",
    company: "TechVenture Inc",
    image: "/professional-woman.png",
    quote: "NovaFlow transformed how we manage workflows. We saw a 40% reduction in manual tasks in the first month.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Founder",
    company: "Growth Labs",
    image: "/professional-man.png",
    quote:
      "The AI-powered suggestions are incredible. It anticipates what we need to automate before we even realize it.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Operations Manager",
    company: "Scale Dynamics",
    image: "/professional-woman-2.png",
    quote: "Best investment we made this year. The ROI was immediate and the integration was seamless.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-to-b from-purple-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-t from-cyan-500/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-balance">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
              Loved by Teams
            </span>
            <br />
            Worldwide
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            See what industry leaders have to say about NovaFlow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured testimonial */}
          <div className="lg:col-span-2 relative p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-xl border border-white/20 hover:border-cyan-400/50 transition-all duration-300 group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 transition-all duration-300" />

            <div className="relative z-10">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-lg text-foreground/90 mb-8 leading-relaxed">{testimonials[0].quote}</p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonials[0].image || "/placeholder.svg"}
                  alt={testimonials[0].name}
                  className="w-16 h-16 rounded-full border-2 border-white/20"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonials[0].name}</p>
                  <p className="text-sm text-foreground/60">{testimonials[0].role}</p>
                  <p className="text-xs text-foreground/50">{testimonials[0].company}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Smaller testimonials */}
          <div className="space-y-6">
            {testimonials.slice(1).map((testimonial, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-cyan-400/30 transition-all duration-300 hover:bg-white/10 group"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-sm text-foreground/80 mb-4 line-clamp-3">{testimonial.quote}</p>

                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full border border-white/20"
                  />
                  <div>
                    <p className="font-semibold text-sm text-foreground">{testimonial.name}</p>
                    <p className="text-xs text-foreground/60">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
