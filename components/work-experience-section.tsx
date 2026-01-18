export default function WorkExperienceSection() {
  const experiences = [
    {
      company: "NAM Builders",
      role: "Full Stack Web Developer - Internship",
      period: "Feb 2025 - May 2025",
      description:
        "Developed and maintained web applications using HTML, CSS, JavaScript, and PHP for backend technology. Collaborated with the design team to implement responsive UI components.",
      icon: "/nam-logo.png",
    },
    {
      company: "UniX Gaming",
      role: "Play-to-Earn Game Scholar - Part-time",
      period: "Feb 2022 - May 2023",
      description: "Played on behalf of a digital asset manager in a play-to-earn game (Axie Infinity), earning in-game currency through strategic gameplay and daily quotas.",
      icon: "/unix-gaming-logo.png",
    },
  ]

  return (
    <section className="py-16 border-b border-muted">
      <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Work Experience</h2>

      <div className="space-y-8">
        {experiences.map((exp, idx) => (
          <div key={idx} className="flex flex-col items-center gap-4 text-center">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
              {exp.icon.startsWith('/') ? (
                <img src={exp.icon} alt={exp.company} className="w-8 h-8 sm:w-10 sm:h-10 object-contain" />
              ) : (
                <span className="text-muted-foreground font-bold">{exp.icon}</span>
              )}
            </div>
            <div className="max-w-md">
              <h3 className="text-xl sm:text-2xl font-bold">{exp.company}</h3>
              <p className="text-muted-foreground font-medium">{exp.role}</p>
              <p className="text-sm text-muted-foreground mt-1">{exp.period}</p>
              <p className="text-foreground/80 mt-3 text-sm leading-relaxed">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
