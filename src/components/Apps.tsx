import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const apps = [
  {
    name: 'SupSync',
    url: 'https://supsync.app',
    tagline: 'Supplement Stack Optimizer',
    description:
      'Detect redundancies, avoid overdosing, and track your daily supplement intake with intelligent analysis and personalized recommendations.',
    tech: ['React Native', 'Expo', 'Supabase', 'TypeScript'],
    icon: '💊',
    gradient: 'from-blue-500 to-cyan-400',
    available: true,
  },
  {
    name: 'SilverFit',
    url: 'https://silverfit.app',
    tagline: 'Adaptive Fitness for Older Adults',
    description:
      'An adaptive fitness platform for the 50+ community — voice-guided workouts, caregiver dashboards, and AI-generated plans. Built for independence, accessibility, and longevity.',
    tech: ['React', 'TypeScript', 'Tailwind', 'Supabase', 'Voice AI'],
    icon: '🏋️',
    gradient: 'from-emerald-500 to-teal-400',
    available: true,
  },
  {
    name: 'TalentPatriot',
    url: 'https://talentpatriot.com',
    tagline: 'ATS/CRM for Boutique Recruiting',
    description:
      'Hiring shouldn\'t be this hard. TalentPatriot is a candidate-first ATS/CRM built for small businesses and boutique staffing firms — relationship-driven recruiting without enterprise complexity. Born out of high-trust cleared hiring environments.',
    tech: ['React', 'Supabase', 'Tailwind', 'PostgreSQL', 'TypeScript'],
    icon: '🎯',
    gradient: 'from-purple-500 to-indigo-400',
    available: true,
  },
  {
    name: 'Coming Soon',
    url: '#',
    tagline: 'New App in Development',
    description:
      'Another project on the horizon. Building tools that solve real problems for real people.',
    tech: ['TBD'],
    icon: '⚡',
    gradient: 'from-orange-500 to-amber-400',
    available: false,
  },
]

export default function Apps() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="apps" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            What I've <span className="gradient-text">Built</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-base">
            Health, fitness, and productivity apps built with modern tech stacks.
            Every app solves a real problem for real people.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {apps.map((app, i) => (
            <motion.div
              key={`${app.name}-${i}`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i }}
              className={`glass-card rounded-2xl p-6 flex flex-col gap-5 hover:border-blue-500/30 transition-all duration-300 group ${
                !app.available ? 'opacity-70' : ''
              }`}
            >
              {/* App header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${app.gradient} flex items-center justify-center text-2xl shadow-lg`}>
                    {app.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{app.name}</h3>
                    <p className="text-white/50 text-sm">{app.tagline}</p>
                  </div>
                </div>
                {app.available ? (
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    Live
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-full bg-white/5 text-white/40 text-xs font-semibold border border-white/10">
                    Soon
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-white/60 text-sm leading-relaxed flex-1">{app.description}</p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2">
                {app.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-300 text-xs font-medium border border-blue-500/15"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* CTA */}
              {app.available ? (
                <a
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r ${app.gradient} text-white text-sm font-semibold shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl group-hover:shadow-lg`}
                >
                  Launch App
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ) : (
                <button
                  disabled
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 text-white/30 text-sm font-semibold cursor-not-allowed border border-white/10"
                >
                  In Development
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
