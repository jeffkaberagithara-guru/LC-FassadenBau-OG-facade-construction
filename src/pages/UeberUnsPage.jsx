import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Shield, Heart, Award, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'

const team = [
  {
    name: 'Croitor Liviu',
    role: 'Gesellschafter',
    description: 'Fachliche Leitung und Projektverantwortung. Über 15 Jahre Erfahrung im Bereich Fassadentechnik.',
  },
  {
    name: 'Croitor Florin',
    role: 'Gesellschafter',
    description: 'Betriebsleitung und Kundenbetreuung. Spezialist für komplexe Sanierungsprojekte.',
  },
  {
    name: 'Croitor Cristian',
    role: 'Gesellschafter',
    description: 'Qualitätssicherung und Materialbeschaffung. Verantwortlich für die Ausführungsqualität.',
  },
]

export default function UeberUnsPage() {
  useEffect(() => {
    document.title = 'Über uns — LC FassadenBau OG'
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
              Über uns
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mb-6 max-w-3xl">
              <span className="font-[family-name:var(--font-display)] italic text-accent text-[0.7em] block">
                Handwerk mit Leidenschaft
              </span>
              Ihre Fassadenexperten
            </h1>
            <p className="text-lg text-ink-light max-w-2xl leading-relaxed">
              Seit 2022 steht LC FassadenBau OG für Qualität, Zuverlässigkeit und Innovation
              im Bereich Vollwärmeschutzfassaden.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-sm font-semibold text-accent tracking-widest uppercase mb-4">
                Unsere Geschichte
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-6">
                Gegründet mit einer Vision
              </h2>
              <div className="space-y-4 text-ink-light text-lg leading-relaxed">
                <p>
                  Am 14. April 2022 wurde die LC FassadenBau OG von den drei Gesellschaftern
                  Croitor Liviu, Croitor Florin und Croitor Cristian gegründet — mit dem Ziel,
                  erstklassige Vollwärmeschutzfassaden in der Steiermark und darüber hinaus
                  anzubieten.
                </p>
                <p>
                  Ausgehend von jahrelanger Erfahrung im Fassadenbau erkannten wir die Nachfrage
                  nach einem zuverlässigen Partner, der sowohl bei Neubauten als auch bei
                  komplexen Sanierungsprojekten höchste Qualitätsstandards einhält.
                </p>
                <p>
                  Heute betreuen wir Kunden in der gesamten Steiermark — von einfachen
                  Einfamilienhausbauten bis hin zu größeren Gewerbe- und Wohnprojekten.
                  Unser Erfolg basiert auf Handwerkssinn, ehrlicher Beratung und
                  langfristigen Kundenbeziehungen.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop"
                  alt="Fassadenarbeiter bei der Arbeit an einem Gebäude"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-slate-200">
                <div className="text-4xl font-bold text-accent">2022</div>
                <div className="text-sm text-ink-light">Gegründet am 14. April</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-semibold text-accent tracking-widest uppercase mb-4">
              Unsere Werte
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
              Wofür wir{' '}
              <span className="font-[family-name:var(--font-display)] italic text-accent">stehen</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Qualität', desc: 'Nur hochwertige Materialien und bewährte Systeme für langlebige Ergebnisse.' },
              { icon: Heart, title: 'Leidenschaft', desc: 'Jedes Projekt wird mit Hingabe und Liebe zum Detail ausgeführt.' },
              { icon: Award, title: 'Zuverlässigkeit', desc: 'Termingerechte Ausführung und transparente Kommunikation.' },
              { icon: Users, title: 'Partnerschaft', desc: 'Langfristige Kundenbeziehungen basierend auf Vertrauen.' },
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-8 rounded-2xl bg-white border border-slate-200/60 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-ink mb-3">{value.title}</h3>
                <p className="text-ink-light text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-semibold text-accent tracking-widest uppercase mb-4">
              Das Team
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
              Die{' '}
              <span className="font-[family-name:var(--font-display)] italic text-accent">
                Gesellschafter
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center p-8 rounded-2xl bg-canvas border border-slate-200/60"
              >
                <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-accent">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-ink mb-1">{member.name}</h3>
                <p className="text-accent text-sm font-medium mb-4">{member.role}</p>
                <p className="text-ink-light text-sm leading-relaxed">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal Info */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-sm font-semibold text-accent mb-2">Firmenbuchnummer</div>
              <div className="text-ink font-medium">FN 579599 b</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-accent mb-2">UID-Nummer</div>
              <div className="text-ink font-medium">ATU78321059</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-accent mb-2">Rechtsform</div>
              <div className="text-ink font-medium">Offene Gesellschaft (OG)</div>
            </div>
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
              Lernen Sie uns persönlich kennen
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
              Vereinbaren Sie ein unverbindliches Beratungsgespräch mit unserem Team.
            </p>
            <Button asChild size="xl" className="bg-white text-accent hover:bg-slate-50">
              <Link to="/kontakt">
                Kontakt aufnehmen <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  )
}
