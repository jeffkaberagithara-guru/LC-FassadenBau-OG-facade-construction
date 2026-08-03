import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, ChevronRight } from 'lucide-react'

const footerLinks = [
  { to: '/leistungen', label: 'Leistungen' },
  { to: '/projekte', label: 'Projekte' },
  { to: '/ueber-uns', label: 'Über uns' },
  { to: '/kontakt', label: 'Kontakt' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="block w-fit mb-6 group" aria-label="LC FassadenBau OG – Startseite">
              <img
                src="/logo.png"
                alt="LC FassadenBau OG"
                className="h-12 lg:h-14 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Ihr Partner für Vollwärmeschutzfassaden in der Steiermark. Qualität, Erfahrung und Handwerkssinn seit 2022.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase text-accent mb-6">Navigation</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors duration-300"
                  >
                    <ChevronRight className="h-3 w-3 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/impressum"
                  className="group flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors duration-300"
                >
                  <ChevronRight className="h-3 w-3 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  Impressum
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold tracking-widest uppercase text-accent mb-6">Kontakt</h3>
            <ul className="space-y-4">
              <li>
                <a href="tel:+4369911138387" className="group flex items-start gap-3 text-slate-400 hover:text-white transition-colors duration-300">
                  <Phone className="h-5 w-5 mt-0.5 text-accent shrink-0" />
                  <span className="text-sm">0699 111 383 87</span>
                </a>
              </li>
              <li>
                <a href="mailto:lcfassadenbauog@gmail.com" className="group flex items-start gap-3 text-slate-400 hover:text-white transition-colors duration-300">
                  <Mail className="h-5 w-5 mt-0.5 text-accent shrink-0" />
                  <span className="text-sm">lcfassadenbauog@gmail.com</span>
                </a>
              </li>
              <li>
                <div className="group flex items-start gap-3 text-slate-400">
                  <MapPin className="h-5 w-5 mt-0.5 text-accent shrink-0" />
                  <span className="text-sm">Hochegger-Straße 31/2<br/>8074 Raaba-Grambach, Österreich</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} LC FassadenBau OG. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <Link to="/impressum" className="hover:text-white transition-colors">Impressum</Link>
            <span className="text-slate-700">|</span>
            <span>FN 579599 b</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
