import ScrollReveal from "./ScrollReveal"
import { IconMail, IconPhone, IconLinkedIn, IconGitHub } from "./Icons"

const contactItems = [
  {
    href: "mailto:khansaheer424@gmail.com",
    icon: IconMail,
    title: "Email",
    subtitle: "khansaheer424@gmail.com",
  },
  {
    href: "tel:+919778550480",
    icon: IconPhone,
    title: "Phone",
    subtitle: "+91 97785 50480",
  },
  {
    href: "https://www.linkedin.com/in/saheer-khan-900b9a26a",
    icon: IconLinkedIn,
    title: "LinkedIn",
    subtitle: "Connect with me",
  },
  {
    href: "https://github.com/saheer456",
    icon: IconGitHub,
    title: "GitHub",
    subtitle: "github.com/saheer456",
  },
]

export default function Contact() {
  return (
    <section className="py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 bg-[#0d0d0d]" id="contact" aria-label="Contact">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto">
            <div className="eyebrow justify-center">Contact</div>
            <h2 className="section-title text-center">Let&apos;s Connect.</h2>
            <p className="text-[#b5b5b5] mt-4 leading-relaxed">
              Actively seeking entry-level <strong className="text-[#ede9e3] font-medium">SOC Analyst L1</strong>,{" "}
              <strong className="text-[#ede9e3] font-medium">Threat Monitoring / MDR</strong>,{" "}
              <strong className="text-[#ede9e3] font-medium">Junior Incident Response</strong>, and{" "}
              <strong className="text-[#ede9e3] font-medium">Junior VAPT / AppSec</strong> roles. Based in Kozhikode,
              Kerala — open to relocation to Bengaluru or Kochi and 24x7 rotational shifts.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12">
          {contactItems.map((item, i) => {
            const Icon = item.icon
            const isExternal = item.href.startsWith("http")
            return (
              <ScrollReveal key={item.title} delay={0.07 * i}>
                <a
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="bg-white/[.035] border border-white/[.09] rounded-xl p-6 text-center transition-all duration-300 hover:border-gold/35 hover:-translate-y-1 hover:bg-gold-dim group min-h-[168px] flex flex-col items-center justify-center"
                >
                  <div className="w-11 h-11 bg-gold-dim rounded-lg flex items-center justify-center text-gold mx-auto mb-3 transition-all duration-300 group-hover:bg-gold group-hover:text-black shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-sm font-bold text-[#ede9e3]">{item.title}</h3>
                  <p className="text-xs text-[#a3a3a3] mt-1.5 leading-relaxed break-all sm:break-normal">
                    {item.subtitle}
                  </p>
                </a>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
