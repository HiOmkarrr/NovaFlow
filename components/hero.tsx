"use client"

import { ArrowRight, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"

export default function Hero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen w-full overflow-hidden pt-24 pb-32">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 -left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse animation-delay-2000" />
        <div className="absolute -bottom-1/4 left-1/3 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse animation-delay-4000" />
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 border border-cyan-400/20 rounded-lg transform rotate-45 animate-float" />
        <div
          className="absolute top-1/2 right-20 w-32 h-32 border border-blue-400/10 rounded-full animate-float animation-delay-2000"
          style={{ animationDuration: "8s" }}
        />
        <div
          className="absolute bottom-32 left-1/4 w-24 h-24 border border-purple-400/15 rounded-lg transform -rotate-12 animate-float animation-delay-4000"
          style={{ animationDuration: "10s" }}
        />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl h-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left content */}
          <div className="space-y-8 z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 w-fit">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-foreground/90">Introducing NovaFlow</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Automate Your
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                Workflow
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-foreground/60 leading-relaxed max-w-md">
              Experience the future of work with AI-powered automation that learns your process, adapts to your needs,
              and eliminates repetitive tasks.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group px-8 py-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg shadow-cyan-500/40 hover:shadow-xl hover:shadow-cyan-400/60 hover:scale-105">
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:border-white/40 text-foreground font-semibold transition-all duration-300 hover:bg-white/20">
                Watch Demo
              </button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="flex -space-x-2">
                <img
                  src="/diverse-avatars.png"
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-background"
                />
                <img
                  src="/diverse-avatars.png"
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-background"
                />
                <img
                  src="/diverse-avatars.png"
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-background"
                />
              </div>
              <p className="text-sm text-foreground/60">Trusted by 10,000+ teams worldwide</p>
            </div>
          </div>

          {/* Right side - Futuristic illustration */}
          <div className="hidden lg:flex items-center justify-center relative h-full min-h-96">
            <div className="relative w-96 h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-2xl blur-2xl" />
              <div className="absolute inset-4 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-xl border border-white/10 backdrop-blur-xl" />
              <div className="absolute inset-12 flex items-center justify-center">
                <div className="space-y-4">
                  <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-transparent rounded-full" />
                  <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-transparent rounded-full" />
                  <div className="w-28 h-1 bg-gradient-to-r from-purple-400 to-transparent rounded-full opacity-60" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(20px) translateX(-10px); }
          75% { transform: translateY(-10px) translateX(20px); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  )
}
