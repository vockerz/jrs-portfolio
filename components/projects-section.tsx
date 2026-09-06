export default function ProjectsSection() {
  const projects = [
    {
      title: "ALMMSC Employee Management System",
      description:
        "Built a web-based employee management system for attendance tracking and leave request approval.",
      image: "/ems-photo.png",
      technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      url: "https://ems-almmsc.rf.gd", // Replace with actual URL
    },
    {
      title: "NAM Inventory System",
      description:
        "Developed an inventory management system for tracking office supplies managed by the HR department.",
      image: "/inventory-photo.png",
      technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      url: "https://nam-inventory-system.rf.gd", // Replace with actual URL
    },
    {
      title: "MyPickN'Place",
      description:
        "Created an E-commerce platform that allows agency employees to order their basic needs, featuring product listings, cart management, checkout, and order tracking.",
      image: "/ecom-photo.png",
      technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      url: "https://bites.wuaze.com/", // Replace with actual URL
    },
  ]

  return (
    <section className="py-16 border-b border-muted">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">My Projects</h2>
      <p className="text-muted-foreground mb-12 text-lg text-center">Check out my latest work</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {projects.map((project, idx) => (
          <a
            key={idx}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-card text-card-foreground border border-border rounded-lg overflow-hidden hover:border-primary/50 hover:shadow-lg hover:-translate-y-2 active:scale-95 transition-all duration-200 flex flex-col h-full"
          >
            {/* Project Image */}
            <div className="relative w-full h-48 overflow-hidden bg-muted">
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Project Content */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-lg font-bold mb-2 text-center">{project.title}</h3>
              <p className="text-foreground/80 mb-6 text-sm leading-relaxed text-center flex-grow">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 justify-center">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
