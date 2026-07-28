import { useEffect } from 'react'
import { motion } from 'framer-motion'

export default function ImpressumPage() {
  useEffect(() => {
    document.title = 'Impressum — LC FassadenBau OG'
  }, [])

  return (
    <>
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
            <h1 className="text-4xl sm:text-5xl font-bold text-ink mb-6">
              Impressum
            </h1>
            <p className="text-lg text-ink-light">Angaben gemäß § 5 E-Commerce-Gesetz (ECG)</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-slate max-w-none"
          >
            <div className="space-y-12">
              {/* Medieninhaber */}
              <div>
                <h2 className="text-xl font-bold text-ink mb-4 pb-2 border-b border-slate-200">
                  Medieninhaber und Herausgeber
                </h2>
                <div className="text-ink-light leading-relaxed space-y-1">
                  <p className="font-semibold text-ink">LC FassadenBau OG</p>
                  <p>Hochegger-Straße 31/2</p>
                  <p>8074 Raaba-Grambach</p>
                  <p>Österreich</p>
                </div>
              </div>

              {/* Kontakt */}
              <div>
                <h2 className="text-xl font-bold text-ink mb-4 pb-2 border-b border-slate-200">
                  Kontakt
                </h2>
                <div className="text-ink-light leading-relaxed space-y-1">
                  <p>
                    <span className="text-ink font-medium">Telefon:</span>{' '}
                    <a href="tel:+4369911138387" className="text-accent hover:underline">0699 111 383 87</a>
                  </p>
                  <p>
                    <span className="text-ink font-medium">E-Mail:</span>{' '}
                    <a href="mailto:lcfassadenbauog@gmail.com" className="text-accent hover:underline">lcfassadenbauog@gmail.com</a>
                  </p>
                </div>
              </div>

              {/* Rechtsform */}
              <div>
                <h2 className="text-xl font-bold text-ink mb-4 pb-2 border-b border-slate-200">
                  Unternehmensform und Zweck
                </h2>
                <div className="text-ink-light leading-relaxed space-y-2">
                  <p>
                    <span className="text-ink font-medium">Rechtsform:</span> Offene Gesellschaft (OG)
                  </p>
                  <p>
                    <span className="text-ink font-medium">Gründungsdatum:</span> 14. April 2022
                  </p>
                  <p>
                    <span className="text-ink font-medium">Tätigkeitsbeschreibung:</span> Erbringung von Dienstleistungen im Bereich Vollwärmeschutzfassaden
                  </p>
                </div>
              </div>

              {/* Firmenbuch */}
              <div>
                <h2 className="text-xl font-bold text-ink mb-4 pb-2 border-b border-slate-200">
                  Registrierung und Identifikationsnummern
                </h2>
                <div className="text-ink-light leading-relaxed space-y-2">
                  <p>
                    <span className="text-ink font-medium">Firmenbuchnummer:</span> FN 579599 b
                  </p>
                  <p>
                    <span className="text-ink font-medium">UID-Nummer:</span> ATU78321059
                  </p>
                  <p>
                    <span className="text-ink font-medium">Crefo-Nr.:</span> 9150480576
                  </p>
                  <p>
                    <span className="text-ink font-medium">Firmenbuchgericht:</span> Landesgericht Graz
                  </p>
                </div>
              </div>

              {/* Gesellschafter */}
              <div>
                <h2 className="text-xl font-bold text-ink mb-4 pb-2 border-b border-slate-200">
                  Persönlich haftende Gesellschafter
                </h2>
                <p className="text-ink-light text-sm mb-4">
                  Alle nachfolgend genannten Gesellschafter sind alleinvertretungsberechtigt:
                </p>
                <div className="space-y-4">
                  {[
                    { name: 'Herr Croitor Liviu', desc: 'Gesellschafter, alleinvertretungsberechtigt' },
                    { name: 'Herr Croitor Florin', desc: 'Gesellschafter, alleinvertretungsberechtigt' },
                    { name: 'Herr Croitor Cristian', desc: 'Gesellschafter, alleinvertretungsberechtigt' },
                  ].map((partner, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-canvas border border-slate-200/60">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                        <span className="text-sm font-bold text-accent">
                          {partner.name.split(' ').slice(1).map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-ink text-sm">{partner.name}</p>
                        <p className="text-ink-muted text-xs">{partner.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Streitschlichtung */}
              <div>
                <h2 className="text-xl font-bold text-ink mb-4 pb-2 border-b border-slate-200">
                  EU-Streitschlichtung
                </h2>
                <div className="text-ink-light leading-relaxed text-sm">
                  <p>
                    Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
                    <a
                      href="https://ec.europa.eu/consumers/odr/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      https://ec.europa.eu/consumers/odr/
                    </a>
                  </p>
                </div>
              </div>

              {/* Verbraucherstreitschlichtung */}
              <div>
                <h2 className="text-xl font-bold text-ink mb-4 pb-2 border-b border-slate-200">
                  Verbraucherstreitschlichtung / Universalschlichtungsstelle
                </h2>
                <div className="text-ink-light leading-relaxed text-sm">
                  <p>
                    Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                    Verbraucherschlichtungsstelle teilzunehmen.
                  </p>
                </div>
              </div>

              {/* Haftung */}
              <div>
                <h2 className="text-xl font-bold text-ink mb-4 pb-2 border-b border-slate-200">
                  Haftung für Inhalte
                </h2>
                <div className="text-ink-light leading-relaxed text-sm">
                  <p>
                    Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen
                    Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind
                    wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte
                    fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine
                    rechtswidrige Tätigkeit hinweisen.
                  </p>
                  <p className="mt-3">
                    Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach
                    den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung
                    ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung
                    möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese
                    Inhalte umgehend entfernen.
                  </p>
                </div>
              </div>

              {/* Copyright */}
              <div>
                <h2 className="text-xl font-bold text-ink mb-4 pb-2 border-b border-slate-200">
                  Urheberrecht
                </h2>
                <div className="text-ink-light leading-relaxed text-sm">
                  <p>
                    Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
                    unterliegen dem österreichischen Urheberrecht. Die Vervielfältigung, Bearbeitung,
                    Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes
                    bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
