import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Tech Recruiting',
    gradient: 'from-blue-500 to-cyan-400',
    badge: 'Available',
    points: [
      'Cleared talent acquisition (TS/SCI, Poly)',
      'Intelligence Community & DoD hiring',
      'Aerospace & defense technical roles',
      'Candidate sourcing, screening & placement',
    ],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Personal Training',
    gradient: 'from-emerald-500 to-teal-400',
    badge: 'Available',
    points: [
      'Certified personal trainer (NPTI)',
      'Nutrition consulting & meal planning',
      'Strength & conditioning programming',
      '18+ years training individuals & teams',
    ],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Athletic Performance',
    gradient: 'from-orange-500 to-amber-400',
    badge: 'Available',
    points: [
      'Sport-specific strength & speed training',
      'Youth & high school athlete development',
      'Team & group performance programming',
      'B.S. Exercise Science — science-backed methods',
    ],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'App Development',
    gradient: 'from-purple-500 to-indigo-400',
    badge: 'Consulting',
    points: [
      'React, TypeScript & Expo mobile apps',
      'Supabase backend & database design',
      'Health, fitness & productivity tools',
      'MVP scoping, build strategy & launch',
    ],
  },
]

export default function Services() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="services" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">What I Offer</p>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            How I Can <span className="gradient-text">Help You</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-base">
            Whether you need to hire great people, get stronger, or build something — reach out and let's talk.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.12 * i }}
              className="glass-card rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300 group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-4">
                  <div className={`w-13 h-13 w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} bg-opacity-10 flex items-center justify-center text-white shadow-lg`}>
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white">{service.title}</h3>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                  service.badge === 'Available'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                }`}>
                  {service.badge}
                </span>
              </div>

              {/* Points */}
              <ul className="flex flex-col gap-2.5">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-white/60">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${service.gradient} mt-1.5 flex-shrink-0`} />
                    {point}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={`mailto:contact@michaelhildebrand.net?subject=Inquiry: ${service.title}`}
                className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent group-hover:opacity-80 transition-opacity`}
              >
                Get in touch
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
