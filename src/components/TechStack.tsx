import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const technologies = [
  { name: 'React', emoji: '⚛️', color: 'from-blue-400 to-cyan-400' },
  { name: 'TypeScript', emoji: '🔷', color: 'from-blue-500 to-blue-700' },
  { name: 'Expo', emoji: '📱', color: 'from-gray-300 to-gray-500' },
  { name: 'Supabase', emoji: '🟢', color: 'from-emerald-400 to-green-600' },
  { name: 'Node.js', emoji: '🟩', color: 'from-green-400 to-green-600' },
  { name: 'Vercel', emoji: '▲', color: 'from-white to-gray-300' },
  { name: 'GitHub', emoji: '🐙', color: 'from-gray-300 to-white' },
  { name: 'VS Code', emoji: '💙', color: 'from-blue-400 to-blue-600' },
  { name: 'Claude Code', emoji: '🤖', color: 'from-orange-400 to-amber-500' },
  { name: 'Tailwind CSS', emoji: '🌊', color: 'from-cyan-400 to-teal-500' },
  { name: 'Figma', emoji: '🎨', color: 'from-pink-400 to-purple-500' },
  { name: 'Canva', emoji: '✏️', color: 'from-blue-400 to-indigo-500' },
]

export default function TechStack() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="tech-stack" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Expertise</p>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Tools & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-base">
            The modern stack I use to build fast, scalable, and beautiful products.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.05 * i }}
              whileHover={{ scale: 1.08, y: -4 }}
              className="glass-card rounded-2xl p-4 flex flex-col items-center gap-2.5 cursor-default hover:border-blue-500/30 transition-all duration-300 group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tech.color} bg-opacity-10 flex items-center justify-center text-2xl shadow-md group-hover:shadow-lg transition-shadow`}>
                {tech.emoji}
              </div>
              <span className="text-white/70 text-xs font-semibold text-center leading-tight group-hover:text-white transition-colors">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
