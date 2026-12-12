import ScrollReveal from "./ScrollReveal"
import { ProjectIcon } from "./Icons"
import { skillCategories } from "@/app/data/skills"

export default function TechnicalStack() {
  return (
    <section
      className="py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 bg-[#0d0d0d]"
      id="stack"
      aria-label="Technical skills and security stack"
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="eyebrow">Capabilities</div>
          <h2 className="section-title">Technical Skills &amp; Security Stack</h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-5 mt-12">
          {skillCategories.map((cat, i) => (
            <ScrollReveal key={cat.title} delay={0.07 * i}>
              <div className="h-full bg-white/[.035] border border-white/[.09] rounded-xl p-5 sm:p-8 transition-all duration-300 hover:border-gold/25">
                <h3 className="font-display text-xs tracking-[.08em] uppercase text-gold flex items-center gap-2.5 mb-5">
                  <ProjectIcon name={cat.icon} className="w-4 h-4 shrink-0" />
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="px-3.5 py-2 border border-white/[.1] rounded-md text-xs sm:text-sm text-[#b5b5b5] transition-all duration-300 hover:border-gold/40 hover:text-[#ede9e3] hover:bg-gold-dim"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
