import Link from "next/link"
import ScrollReveal from "./ScrollReveal"
import { ProjectIcon } from "./Icons"
import { otherProjects } from "@/app/data/projects"

export default function EngineeringProjects() {
  return (
    <section className="py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12" aria-label="Security labs and engineering projects">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="eyebrow">Portfolio</div>
          <h2 className="section-title">Security Labs &amp; Engineering Work</h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {otherProjects.map((project, i) => {
            const isExternal = project.url.startsWith("http")
            return (
              <ScrollReveal key={project.title} delay={0.05 * i}>
                <article className="group h-full flex flex-col bg-white/[.035] border border-white/[.09] rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-gold/30 hover:shadow-[0_24px_48px_rgba(0,0,0,.55)]">
                  <div
                    className={`h-[140px] flex items-center justify-center relative overflow-hidden bg-gradient-to-br ${project.gradient}`}
                  >
                    <span className="relative z-10 text-white/55 transition-transform duration-300 group-hover:scale-110">
                      <ProjectIcon name={project.icon} className="w-10 h-10" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070707]/85 to-transparent" />
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-[0.68rem] tracking-[.12em] uppercase text-gold mb-2">
                      {project.type}
                    </div>
                    <h3 className="font-display text-lg font-bold mb-2 text-[#ede9e3]">{project.title}</h3>
                    <p className="text-sm text-[#b5b5b5] leading-relaxed mb-4 flex-1">{project.description}</p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 bg-white/[.04] border border-white/[.09] rounded text-[0.68rem] text-[#a3a3a3]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {isExternal ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-gold transition-all duration-300 hover:gap-3"
                      >
                        {project.linkLabel || "Live Site"} <span aria-hidden="true">→</span>
                      </a>
                    ) : (
                      <Link
                        href={project.url}
                        className="inline-flex items-center gap-2 text-sm font-medium text-gold transition-all duration-300 hover:gap-3"
                      >
                        {project.linkLabel || "View Details"} <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
