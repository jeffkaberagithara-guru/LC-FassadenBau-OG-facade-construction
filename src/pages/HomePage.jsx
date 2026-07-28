import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Shield, Award, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useMouseParallax, usePrefersReducedMotion } from '@/hooks'
import ServiceCard from '@/components/ServiceCard'
import BlueprintRevealCard from '@/components/BlueprintRevealCard'
import { services, projects } from '@/data'

const heroVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
}

const lineVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function HomePage() {
  const heroRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const parallax = useMouseParallax(heroRef, { intensity: 15, smoothing: 0.06 })
  const [heroVisible, setHeroVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHeroVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const featuredProjects = projects.slice(0, 4)

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-[100dvh] min-h-[600px] overflow-hidden flex items-center">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&h=1080&fit=crop"
          >
            <source src="https://videos.pexels.com/video-files/6197133/6197133-uhd_2560_1440_30fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        {/* Blueprint CAD Grid Overlay with parallax */}
        {!reducedMotion && (
          <div
            className="absolute inset-0 z-[1] pointer-events-none opacity-[0.07]"
            style={{
              transform: `translate(${parallax.x}px, ${parallax.y}px)`,
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />
        )}

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full pt-20">
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate={heroVisible ? 'visible' : 'hidden'}
            className="max-w-3xl"
          >
            <motion.div variants={fadeUp} className="mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium rounded-full border border-white/20">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Raaba-Grambach · Steiermark
              </span>
            </motion.div>

            <motion.h1 variants={lineVariants} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-[1.1]">
              <span className="block font-[family-name:var(--font-display)] italic text-red-200 text-[0.65em] leading-none">
                Professionell.
              </span>
              <span className="block">
                Fassaden, die <br className="hidden sm:block" />
                <span className="text-red-300">begeistern.</span>
              </span>
            </motion.h1>

            <motion.p variants={lineVariants} className="text-lg sm:text-xl text-white/70 max-w-xl mb-8 leading-relaxed">
              Vollwärmeschutzfassaden für optimalen Wohnkomfort und Energieeffizienz.
              Ihr erfahrener Partner in der Steiermark.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="xl" className="text-base">
                <Link to="/kontakt">
                  Kostenloses Angebot anfordern
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="xl" className="text-white hover:bg-white/10 text-base">
                <Link to="/projekte">
                  Unsere Projekte ansehen
                </Link>
              </Button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-6 items-center">
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Shield className="h-4 w-4 text-green-400" />
                Geprüftes Unternehmen
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Clock className="h-4 w-4 text-red-300" />
                Seit 2022
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Award className="h-4 w-4 text-yellow-400" />
                Alleinvertretungsberechtigt
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2"
          >
            <div className="w-1 h-2.5 rounded-full bg-white/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* Trust Bar */}
      <section className="relative z-10 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-center">
            {[
              { value: '100%', label: 'Energieeffizienz' },
              { value: '20+', label: 'Projekte abgeschlossen' },
              { value: '3', label: 'Alleinvertretungsberechtigte Gesellschafter' },
              { value: '24/7', label: 'Erreichbar für Notfälle' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="text-3xl lg:text-4xl font-bold text-accent mb-1">{stat.value}</div>
                <div className="text-sm text-ink-light">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28 bg-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-semibold text-accent tracking-widest uppercase mb-4">
              Unsere Leistungen
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-4">
              <span className="font-[family-name:var(--font-display)] italic text-accent text-[0.8em]">
                Kompetenz
              </span>{' '}
              in jeder Fassade
            </h2>
            <p className="text-ink-light max-w-2xl mx-auto text-lg">
              Von der Dämmung bis zur Oberfläche — wir bieten das gesamte Spektrum
              rund um Vollwärmeschutzfassaden.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12"
          >
            <div>
              <span className="inline-block text-sm font-semibold text-accent tracking-widest uppercase mb-4">
                Ausgewählte Projekte
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
                Unsere{' '}
                <span className="font-[family-name:var(--font-display)] italic text-accent">
                  Referenzen
                </span>
              </h2>
            </div>
            <Button asChild variant="outline" className="mt-4 sm:mt-0 shrink-0">
              <Link to="/projekte">
                Alle Projekte <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <BlueprintRevealCard project={project} index={i} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent via-accent-deep to-slate-900" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              <span className="font-[family-name:var(--font-display)] italic text-red-200 block text-[0.7em]">
                Bereit für Ihre neue Fassade?
              </span>
              <span className="block text-xl sm:text-2xl lg:text-3xl font-normal text-white/80 mt-4">
                Fordern Sie jetzt Ihr kostenloses Angebot an.
              </span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Button asChild size="xl" className="bg-white text-accent hover:bg-slate-50 text-base shadow-2xl">
                <Link to="/kontakt">
                  Angebot anfordern
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10 text-base">
                <a href="tel:+4369911138387">
                  Jetzt anrufen: 0699 111 383 87
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
