import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Calendar, Clock, Users, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { projects } from '@/data'

export default function ProjektDetailPage() {
  const { slug } = useParams()
  const project = projects.find(p => p.slug === slug)

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — LC FassadenBau OG`
    }
  }, [project])

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-ink mb-4">Projekt nicht gefunden</h1>
          <Button asChild variant="outline">
            <Link to="/projekte">← Zurück zu Projekten</Link>
          </Button>
        </div>
      </div>
    )
  }

  const relatedProjects = projects
    .filter(p => p.id !== project.id)
    .slice(0, 3)

  return (
    <>
      {/* Hero Image */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Button asChild variant="ghost" size="sm" className="text-white/80 hover:text-white mb-4 hover:bg-white/10">
                <Link to="/projekte">
                  <ArrowLeft className="h-4 w-4" /> Alle Projekte
                </Link>
              </Button>
              <span className="inline-flex px-3 py-1 bg-accent/90 text-white text-xs font-semibold rounded-lg mb-4 ml-4">
                {project.category}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                {project.title}
              </h1>
              <div className="flex flex-wrap gap-4 text-white/70 text-sm">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" /> {project.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" /> {project.year}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> {project.duration}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <h2 className="text-2xl font-bold text-ink mb-6">Projektbeschreibung</h2>
              <p className="text-ink-light text-lg leading-relaxed mb-8">{project.description}</p>

              <h3 className="text-lg font-bold text-ink mb-4">Umfang der Arbeiten</h3>
              <p className="text-ink-light leading-relaxed mb-8">{project.scope}</p>

              <h3 className="text-lg font-bold text-ink mb-4">Verwendete Systeme & Materialien</h3>
              <ul className="space-y-3 mb-8">
                {project.systems.map((system, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                    <span className="text-ink-light">{system}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="bg-canvas rounded-2xl p-8 sticky top-24">
                <h3 className="text-lg font-bold text-ink mb-6">Projektdetails</h3>
                <dl className="space-y-4">
                  {[
                    { label: 'Auftraggeber', value: project.client },
                    { label: 'Standort', value: project.location },
                    { label: 'Dauer', value: project.duration },
                    { label: 'Jahr', value: project.year },
                    { label: 'Kategorie', value: project.category },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-start">
                      <dt className="text-sm text-ink-muted">{item.label}</dt>
                      <dd className="text-sm font-medium text-ink text-right">{item.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 pt-6 border-t border-slate-200">
                  <Button asChild className="w-full">
                    <Link to="/kontakt">
                      Ähnliches Projekt anfragen
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-16 lg:py-24 bg-canvas">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-ink mb-8">Weitere Projekte</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((rp) => (
                <Link
                  key={rp.id}
                  to={`/projekte/${rp.slug}`}
                  className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={rp.image}
                      alt={rp.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-ink group-hover:text-accent transition-colors">
                      {rp.title}
                    </h3>
                    <p className="text-sm text-ink-light mt-1">{rp.location} · {rp.year}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
