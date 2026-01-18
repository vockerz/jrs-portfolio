export default function SkillsSection() {
  const skills = [
    "JavaScript",
    "PHP",
    "Java",
    "Python",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Tailwind CSS",
    "MySQL",
    "MariaDB",
    "C",
    "C++",
    "RESTful APIs",
    "Git",
    "GitHub", 
    "Visual Basic",
  ]

  return (
    <section className="py-16 border-b border-muted">
      <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Skills</h2>
      <div className="flex flex-wrap gap-3 sm:gap-4 justify-center">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 bg-muted text-foreground rounded-full text-sm sm:text-base font-medium border border-muted-foreground/20 hover:border-muted-foreground/50 hover:bg-muted/80 hover:scale-110 transition-all duration-200 cursor-pointer"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}
