import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, Clock, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

export default function KontaktPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    document.title = 'Kontakt — LC FassadenBau OG'
  }, [])

  const validate = () => {
    const errs = {}
    if (!formState.name.trim()) errs.name = 'Bitte geben Sie Ihren Namen ein.'
    if (!formState.email.trim()) errs.email = 'Bitte geben Sie Ihre E-Mail-Adresse ein.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) errs.email = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.'
    if (!formState.message.trim()) errs.message = 'Bitte geben Sie eine Nachricht ein.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
    }
  }

  const handleChange = (field) => (e) => {
    setFormState(prev => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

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
              Kontakt
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mb-6 max-w-3xl">
              <span className="font-[family-name:var(--font-display)] italic text-accent text-[0.7em] block">
                Sprechen Sie uns an
              </span>
              Wir freuen uns auf Sie
            </h1>
            <p className="text-lg text-ink-light max-w-2xl leading-relaxed">
              Haben Sie Fragen oder möchten Sie ein Angebot anfordern? Kontaktieren Sie uns
              — wir beraten Sie gerne unverbindlich.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <h2 className="text-2xl font-bold text-ink mb-8">Kontaktdaten</h2>

              <div className="space-y-6">
                <a href="tel:+4369911138387" className="flex items-start gap-4 group p-4 rounded-xl hover:bg-canvas transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                    <Phone className="h-5 w-5 text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink mb-1">Telefon</div>
                    <div className="text-ink-light group-hover:text-accent transition-colors">0699 111 383 87</div>
                  </div>
                </a>

                <a href="mailto:lcfassadenbauog@gmail.com" className="flex items-start gap-4 group p-4 rounded-xl hover:bg-canvas transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                    <Mail className="h-5 w-5 text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink mb-1">E-Mail</div>
                    <div className="text-ink-light group-hover:text-accent transition-colors">lcfassadenbauog@gmail.com</div>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink mb-1">Adresse</div>
                    <div className="text-ink-light leading-relaxed">
                      Hochegger-Straße 31/2<br />
                      8074 Raaba-Grambach<br />
                      Österreich
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink mb-1">Erreichbarkeit</div>
                    <div className="text-ink-light text-sm">
                      Mo–Fr: 07:00 – 18:00<br />
                      Sa: Nach Vereinbarung
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-3"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 rounded-2xl p-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-6">
                    <Check className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-ink mb-3">Nachricht gesendet!</h3>
                  <p className="text-ink-light">
                    Vielen Dank für Ihre Nachricht. Wir melden uns innerhalb von 24 Stunden bei Ihnen.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6"
                    onClick={() => { setSubmitted(false); setFormState({ name: '', email: '', phone: '', subject: '', message: '' }) }}
                  >
                    Neue Nachricht senden
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-canvas rounded-2xl p-8 lg:p-10 space-y-6">
                  <h2 className="text-2xl font-bold text-ink mb-2">Nachricht senden</h2>
                  <p className="text-ink-light text-sm mb-8">Felder mit * sind Pflichtfelder.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="mb-2 block">Name *</Label>
                      <Input
                        id="name"
                        value={formState.name}
                        onChange={handleChange('name')}
                        placeholder="Vor- und Nachname"
                        className={errors.name ? 'border-red-500' : ''}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <Label htmlFor="email" className="mb-2 block">E-Mail *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formState.email}
                        onChange={handleChange('email')}
                        placeholder="ihre@email.at"
                        className={errors.email ? 'border-red-500' : ''}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone" className="mb-2 block">Telefon</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formState.phone}
                        onChange={handleChange('phone')}
                        placeholder="+43 ..."
                      />
                    </div>
                    <div>
                      <Label htmlFor="subject" className="mb-2 block">Betreff</Label>
                      <Input
                        id="subject"
                        value={formState.subject}
                        onChange={handleChange('subject')}
                        placeholder="Worum geht es?"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message" className="mb-2 block">Nachricht *</Label>
                    <Textarea
                      id="message"
                      value={formState.message}
                      onChange={handleChange('message')}
                      placeholder="Beschreiben Sie Ihr Projekt oder Ihre Anfrage..."
                      rows={5}
                      className={errors.message ? 'border-red-500' : ''}
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    <Send className="h-4 w-4" />
                    Nachricht senden
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl font-bold text-ink mb-2">So finden Sie uns</h2>
            <p className="text-ink-light">Hochegger-Straße 31/2, 8074 Raaba-Grambach</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-lg border border-slate-200"
          >
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=16.48%2C47.03%2C16.52%2C47.06&layer=mapnik&marker=47.045%2C16.500"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Standort von LC FassadenBau OG in Raaba-Grambach"
            />
          </motion.div>
        </div>
      </section>
    </>
  )
}
