import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const skills = [
  'React', 'TypeScript', 'Expo', 'Supabase', 'Node.js', 'Claude Code',
  'Strength & Conditioning', 'Nutrition Consulting', 'Youth Football Coaching', 'Exercise Science',
]

const stats = [
  { value: '8', unit: 'Yrs', label: 'Recruiting' },
  { value: '18', unit: 'Yrs', label: 'Coaching' },
  { value: '3', unit: '', label: 'Apps Built' },
]

export default function About() {
  const [ref, inView] = useInView(0.15)

  return (
    <section id="about" className="section-padding bg-[#0d1530]/50">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Who I Am</p>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Photo + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col items-center gap-8"
          >
            {/* Avatar */}
            <div className="relative w-48 h-48 rounded-2xl overflow-hidden border border-blue-500/20 shadow-xl shadow-blue-500/10">
              <img
                src="/headshot.jpg"
                alt="Michael A. Hildebrand"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="glass-card rounded-xl p-4 text-center"
                >
                  <div className="text-2xl font-extrabold text-blue-400">
                    {stat.value}
                    <span className="text-sm ml-0.5">{stat.unit}</span>
                  </div>
                  <div className="text-white/50 text-xs font-medium mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Bio + Skills */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col gap-6"
          >
            <div>
              <h3 className="text-2xl font-bold mb-4 text-white">
                Recruiter. Builder. Coach.
              </h3>
              <p className="text-white/65 leading-relaxed text-base mb-4">
                I solve two problems at once: helping companies find talent they didn't know existed,
                and helping professionals discover opportunities they didn't know were possible.
                As a senior tech recruiter with 8 years of experience, I specialize in cleared talent
                acquisition for the Intelligence Community, Aerospace, and DoD — combining data-driven
                sourcing with a genuine instinct for understanding what motivates people and what makes
                a role feel like the right fit.
              </p>
              <p className="text-white/65 leading-relaxed text-base mb-4">
                I'm also an entrepreneur and builder. I'm developing TalentPatriot — a modern ATS/CRM
                built specifically for government contractors and boutique staffing firms who care about
                hiring done right. And I'm building SilverFit, an adaptive fitness platform for older
                adults with voice-guided workouts and caregiver support tools.
              </p>
              <p className="text-white/65 leading-relaxed text-base">
                My background in coaching football and training athletes since 2009 taught me how to
                spot potential, develop talent, and build winning teams — the same principles that guide
                how I recruit today. Whether I'm recruiting, coaching, or building software, I focus
                on one goal: helping people and organizations reach their full potential.
              </p>
            </div>

            {/* Skills */}
            <div>
              <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-3">
                Skills & Tools
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.07, duration: 0.4 }}
                    className="px-4 py-1.5 rounded-full text-sm font-medium glass text-blue-300 border border-blue-500/20 hover:border-blue-400/40 hover:text-blue-200 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => document.querySelector('#apps')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold text-sm transition-colors group w-fit"
            >
              See what I'm building
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
