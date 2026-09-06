"use client"

import { useState } from "react"

export default function HeroSection() {
  const [isTransitioning, setIsTransitioning] = useState(false)

  const scrollToSection = (sectionId: string) => {
    setIsTransitioning(true)
    setTimeout(() => {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
      setIsTransitioning(false)
    }, 300) // Delay for transition
  }

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-8 pb-16">
      <div className="max-w-3xl w-full border-b border-muted pb-8">
        {/* Profile Photo and Text - Centered Column Layout */}
        <div className="flex flex-col items-center gap-6 md:gap-8">
          {/* Text Content - Centered */}
          <div className="text-center w-full">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 tracking-tight">
              Hi, I'm <span className="text-primary">Raph!</span>
            </h1> 
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
              I’m a software engineer and ambitious programmer who enjoys building <br />useful applications and solving real-world problems through code.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection('projects')}
                disabled={isTransitioning}
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50"
              >
                View my work
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                disabled={isTransitioning}
                className="px-8 py-3 border border-muted-foreground text-foreground rounded-lg font-medium hover:bg-muted hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50"
              >
                Get in touch
              </button>
            </div>
          </div>

          {/* Profile Photo - Centered Below Text */}
          <div className="relative">
            <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border-2 border-primary/20 transition-all duration-300 hover:border-primary/50 hover:shadow-lg">
              <img
                src="/raph-new-pfp.png"
                alt="Raph's profile photo"
                className="w-full h-full object-cover scale-[1.5] origin-center"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
