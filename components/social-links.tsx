import { Github, Linkedin, Twitter, Home, FileText, Youtube, Rss } from "lucide-react"

export default function SocialLinks() {
  const links = [
    { icon: Home, href: "#", label: "Home" },
    { icon: FileText, href: "#", label: "Resume" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Rss, href: "#", label: "RSS" },
  ]

  return (
    <div className="flex gap-6 items-center justify-center flex-wrap">
      {links.map(({ icon: Icon, href, label }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon size={20} />
        </a>
      ))}
    </div>
  )
}
