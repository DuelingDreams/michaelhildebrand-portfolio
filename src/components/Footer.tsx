export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/35">
        <p>© {new Date().getFullYear()} Michael A. Hildebrand. All rights reserved.</p>
        <p>
          Built by Michael Hildebrand with{' '}
          <span className="text-blue-400/70">Claude Code</span> +{' '}
          <span className="text-white/50">Vercel</span>
        </p>
      </div>
    </footer>
  )
}
