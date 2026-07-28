import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Filter } from 'lucide-react'
import BlueprintRevealCard from '@/components/BlueprintRevealCard'
import { projects } from '@/data'

const categories = ['Alle', ...new Set(projects.map(p => p.category))]

export default function ProjektePage() {
  const [filter, setFilter] = useState('Alle')

  useEffect(() => {
    document.title = 'Projekte — LC FassadenBau OG'
  }, [])

  const filtered = filter === 'Alle' ? projects : projects.filter(p => p.category === filter)

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-b from-slate-50 to-canvas overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(139,26,46,0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139,26,46,0.4) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-sm font-semibold text-accent tracking-widest uppercase mb-4">
              Unsere Arbeit
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mb-6 max-w-3xl">
              <span className="font-[family-name:var(--font-display)] italic text-accent text-[0.7em] block">
                Projekte
              </span>
              Referenzen aus der Steiermark
            </h1>
            <p className="text-lg text-ink-light max-w-2xl leading-relaxed">
              Entdecken Sie unsere abgeschlossenen Projekte — von der Sanierung bis zum Neubau.
              Bewegen Sie die Maus über die Bilder, um die darunterliegende Struktur zu enthüllen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="bg-white border-b border-slate-200 sticky top-16 lg:top-20 z-30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 py-4 overflow-x-auto">
            <Filter className="h-4 w-4 text-ink-muted shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  filter === cat
                    ? 'bg-accent text-white shadow-md'
                    : 'bg-slate-100 text-ink-light hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="py-16 lg:py-24 bg-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <BlueprintRevealCard project={project} index={i} />
              </motion.div>
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-ink-light">
              Keine Projekte in dieser Kategorie gefunden.
            </div>
          )}
        </div>
      </section>
    </>
  )
}
