"use client"

import { useState, useEffect } from "react"
import { Sun, Moon, Home, FileText, Github, Linkedin, Mail } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export default function Navbar() {
  const [isDark, setIsDark] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isDarkMode = document.documentElement.classList.contains("dark")
    setIsDark(isDarkMode)
  }, [])

  const toggleTheme = () => {
    const html = document.documentElement
    if (isDark) {
      html.classList.remove("dark")
      localStorage.setItem("theme", "light")
      setIsDark(false)
    } else {
      html.classList.add("dark")
      localStorage.setItem("theme", "dark")
      setIsDark(true)
    }
  }

  if (!mounted) return null

  const navLinks = [
    { icon: Home, href: "#", label: "Home" },
    { icon: FileText, href: "https://drive.google.com/file/d/1Lv4d1eLIiaTdzsHeYXo9dHXhj_7qKy8O/view?usp=sharing", label: "Resume" },
    { icon: Github, href: "https://github.com/vockerz", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/john-raphael-samaniego-8b7390371/", label: "LinkedIn" },
    { icon: Mail, href: "mailto:raphsamaniego19@gmail.com", label: "Gmail" },
  ]

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-background/95 backdrop-blur-md border border-border rounded-full px-6 py-4 shadow-lg">
      <div className="flex items-center gap-4">
        {navLinks.map(({ icon: Icon, href, label }) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <a
                href={href}
                aria-label={label}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200 hover:scale-110 active:scale-95"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon size={24} />
              </a>
            </TooltipTrigger>
            <TooltipContent>
              <p>{label}</p>
            </TooltipContent>
          </Tooltip>
        ))}

        <div className="w-px h-6 bg-border" />

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200 hover:scale-110 active:scale-95"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={24} /> : <Moon size={24} />}
            </button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Toggle theme</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </nav>
  )
}
