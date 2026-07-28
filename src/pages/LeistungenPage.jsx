import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ServiceCard from '@/components/ServiceCard'
import { services } from '@/data'

export default function LeistungenPage() {
  useEffect(() => {
    document.title = 'Leistungen — LC FassadenBau OG'
  }, [])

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
              Was wir bieten
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mb-6 max-w-3xl">
              <span className="font-[family-name:var(--font-display)] italic text-accent text-[0.7em] block">
                Leistungen
              </span>
              Komplettservice für Ihre Fassade
            </h1>
            <p className="text-lg text-ink-light max-w-2xl leading-relaxed">
              Von der Erstberatung bis zum fertigen Ergebnis — wir sind Ihr zuverlässiger Partner
              für alle Arbeiten rund um Vollwärmeschutzfassaden.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-20 lg:py-28 bg-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-semibold text-accent tracking-widest uppercase mb-4">
              Ihr Weg zur neuen Fassade
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
              So arbeiten{' '}
              <span className="font-[family-name:var(--font-display)] italic text-accent">wir</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Beratung', desc: 'Kostenlose Vor-Ort-Beratung und Bestandsaufnahme Ihrer Fassade.' },
              { step: '02', title: 'Planung', desc: 'Individuelle Fassadenplanung mit Material- und Farbberatung.' },
              { step: '03', title: 'Ausführung', desc: 'Professionelle Umsetzung durch erfahrene Facharbeiter.' },
              { step: '04', title: 'Garantie', desc: 'Abschlussbesprechung, Dokumentation und langfristige Gewährleistung.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative"
              >
                <div className="text-6xl font-bold text-slate-100 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-ink mb-2">{item.title}</h3>
                <p className="text-ink-light text-sm leading-relaxed">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden lg:block absolute top-8 right-0 w-12 h-[2px] bg-gradient-to-r from-accent to-transparent translate-x-full" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-sm font-semibold text-accent tracking-widest uppercase mb-4">
                Materialien & Systeme
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-6">
                Nur das{' '}
                <span className="font-[family-name:var(--font-display)] italic text-accent">Beste</span>{' '}
                für Ihre Fassade
              </h2>
              <p className="text-ink-light text-lg leading-relaxed mb-8">
                Wir arbeiten ausschließlich mit hochwertigen Dämmstoffen und Systemen namhafter Hersteller.
                Jedes Material wird individuell auf Ihre Bedürfnisse abgestimmt.
              </p>
              <ul className="space-y-3">
                {[
                  'EPS-Dämmung (expandiertes Polystyrol)',
                  'Mineralische Dämmplatten',
                  'Schaumglas-Dämmung fürSockelbereiche',
                  'Silikonharz- und Mineralputze',
                  'Wärmebrückenverkleidungen',
                  'Fassadenanstriche in RAL-Farbtönen',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-ink">
                    <Check className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden bg-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=800&fit=crop"
                  alt="Dämmmaterialien und Verputzwerkzeuge für Fassadendämmung"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-accent text-white p-6 rounded-2xl shadow-xl max-w-[200px]">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm text-white/80">Jahre Erfahrung im Fachhandwerk</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-accent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Haben Sie Fragen zu unseren Leistungen?
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
              Kontaktieren Sie uns für ein unverbindliches Beratungsgespräch.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="xl" className="bg-white text-accent hover:bg-slate-50">
                <Link to="/kontakt">
                  Kontakt aufnehmen <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="border-white/40 text-white hover:bg-white/10">
                <a href="tel:+4369911138387">0699 111 383 87</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
