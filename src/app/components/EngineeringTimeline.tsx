import ScrollReveal from "./ScrollReveal"
import { timeline } from "@/app/data/timeline"

export default function EngineeringTimeline() {
  return (
    <section
      className="py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12"
      id="timeline"
      aria-label="Engineering and cybersecurity journey"
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="eyebrow">Journey</div>
          <h2 className="section-title">Education &amp; Experience</h2>
        </ScrollReveal>

        <div className="relative mt-12 md:mt-16">
          <div className="absolute left-[12px] md:left-[16px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/[.12] to-transparent" />

          {timeline.map((entry, i) => (
            <ScrollReveal
              key={entry.year + entry.title}
              delay={0.08 * i}
              className="relative mb-8 md:mb-10 last:mb-0 pl-[28px] md:pl-[36px] group"
            >
              <div className="absolute left-[12px] md:left-[16px] top-[28px] md:top-[38px] -translate-x-1/2 z-10">
                <div className="w-2.5 md:w-3 h-2.5 md:h-3 bg-gold rounded-full shadow-[0_0_0_4px_rgba(200,164,74,.15)] transition-all duration-300 group-hover:scale-110" />
              </div>

              <div className="bg-white/[.035] border border-white/[.09] rounded-xl p-5 md:p-8 transition-all duration-300 hover:border-gold/25">
                <div className="text-[0.68rem] tracking-[.1em] uppercase text-gold mb-2">{entry.year}</div>
                <h3 className="font-display text-lg md:text-xl font-bold mb-1 text-[#ede9e3]">{entry.title}</h3>
                <p className="text-sm text-[#9a9a9a] mb-4">{entry.subtitle}</p>
                <p className="text-sm text-[#b5b5b5] leading-relaxed mb-5">{entry.description}</p>
                <div className="flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 border border-white/[.1] rounded-full text-[0.68rem] text-[#a3a3a3]"
                    >
                      {tag}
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
