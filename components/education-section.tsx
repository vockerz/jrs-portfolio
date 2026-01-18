export default function EducationSection() {
  return (
    <section className="pt-1 pb-16 border-b border-muted">
      <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Education</h2>
      <div className="flex gap-6 sm:gap-8 justify-center">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
          <img
            src="/ub-logo.png"
            alt="University of Batangas Logo"
            className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
          />
        </div>
        <div className="text-center max-w-md">
          <h3 className="text-xl sm:text-2xl font-bold">University of Batangas Lipa City</h3>
          <p className="text-muted-foreground mt-1">Bachelor of Science in Information Technology</p>
          <p className="text-sm text-muted-foreground mt-2">2021 - 2025</p>
        </div>
      </div>
    </section>
  )
}
