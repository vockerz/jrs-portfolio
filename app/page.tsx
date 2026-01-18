import HeroSection from "@/components/hero-section"
import EducationSection from "@/components/education-section"
import SkillsSection from "@/components/skills-section"
import ProjectsSection from "@/components/projects-section"
import WorkExperienceSection from "@/components/work-experience-section"
import ContactSection from "@/components/contact-section"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <section id="about" className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <EducationSection />
          <SkillsSection />
        </div>
      </section>
      <section id="projects" className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <ProjectsSection />
          <WorkExperienceSection />
        </div>
      </section>
      <section id="contact" className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <ContactSection />
        </div>
      </section>
      <footer className="border-t border-muted py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto flex justify-center">
        </div>
      </footer>
    </main>
  )
}
