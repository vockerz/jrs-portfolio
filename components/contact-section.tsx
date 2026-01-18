export default function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold mb-6">Get in Touch</h2>
        <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          Have a project in mind or want to collaborate? Feel free to reach out. I'm always excited to work on new and
          interesting projects.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:raphsamaniego19@gmail.com"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            Send me an email
          </a>
          <a
            href="https://drive.google.com/file/d/1Lv4d1eLIiaTdzsHeYXo9dHXhj_7qKy8O/view?usp=sharing"
            className="px-8 py-3 border border-muted-foreground text-foreground rounded-lg font-medium hover:bg-muted hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            My Resume
          </a>
          {/* Additional contact options can be added here */}
        </div>
      </div>
    </section>
  )
}
