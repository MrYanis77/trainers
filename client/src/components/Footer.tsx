/* ============================================================
   NEXYTAL TRAINERS — Footer Component
   Premium footer with links, contact info, legal, certifications
   ============================================================ */

import { Link } from "wouter";
import { Zap, Phone, Mail, MapPin, Linkedin, Twitter, Facebook, ArrowRight, Shield, Award } from "lucide-react";

const expertisesLinks = [
  { label: "Formateur IA", href: "/expertises/ia" },
  { label: "Formateur Cybersécurité", href: "/expertises/cybersecurite" },
  { label: "Formateur Cloud", href: "/expertises/cloud" },
  { label: "Formateur DevOps", href: "/expertises/devops" },
  { label: "Formateur Développeur Web", href: "/expertises/dev-web" },
  { label: "Formateur Data Analyst", href: "/expertises/data" },
  { label: "Formateur RH", href: "/expertises/rh" },
  { label: "Formateur Management", href: "/expertises/management" },
];

const villesLinks = [
  { label: "Formateurs Paris", href: "/villes/paris" },
  { label: "Formateurs Lyon", href: "/villes/lyon" },
  { label: "Formateurs Marseille", href: "/villes/marseille" },
  { label: "Formateurs Lille", href: "/villes/lille" },
  { label: "Formateurs Bordeaux", href: "/villes/bordeaux" },
  { label: "Formateurs Toulouse", href: "/villes/toulouse" },
  { label: "Formateurs Nantes", href: "/villes/nantes" },
  { label: "Formateurs Strasbourg", href: "/villes/strasbourg" },
];

export default function Footer() {
  return (
    <footer style={{ background: "oklch(0.16 0.05 250)", color: "oklch(0.85 0.01 80)" }}>
      {/* Newsletter banner */}
      <div style={{ background: "oklch(0.22 0.06 250)", borderBottom: "1px solid oklch(0.28 0.06 250)" }}>
        <div className="container py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Restez informé des opportunités
              </h3>
              <p className="text-sm" style={{ color: "oklch(0.7 0.03 250)" }}>
                Recevez les dernières missions et offres de formation disponibles.
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 md:w-72 px-4 py-2.5 rounded-lg text-sm outline-none"
                style={{
                  background: "oklch(0.28 0.06 250)",
                  border: "1px solid oklch(0.35 0.06 250)",
                  color: "white",
                  fontFamily: "'Nunito Sans', sans-serif"
                }}
              />
              <button className="btn-amber text-sm px-5 py-2.5 whitespace-nowrap">
                S'abonner
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "oklch(0.28 0.06 250)" }}>
                <Zap className="w-5 h-5" style={{ color: "oklch(0.73 0.18 75)" }} />
              </div>
              <div>
                <span className="font-black text-xl text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>Nexytal</span>
                <span className="font-black text-xl" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}> Trainers</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "oklch(0.65 0.03 250)" }}>
              La plateforme de référence pour le recrutement et la mise à disposition de formateurs experts en France. IT, IA, cybersécurité, management et digital.
            </p>
            <div className="flex items-center gap-3 mb-6">
              <a href="#" className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
                style={{ background: "oklch(0.28 0.06 250)" }}
                onMouseEnter={e => (e.currentTarget.style.background = "oklch(0.73 0.18 75)")}
                onMouseLeave={e => (e.currentTarget.style.background = "oklch(0.28 0.06 250)")}
              >
                <Linkedin className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
                style={{ background: "oklch(0.28 0.06 250)" }}
                onMouseEnter={e => (e.currentTarget.style.background = "oklch(0.73 0.18 75)")}
                onMouseLeave={e => (e.currentTarget.style.background = "oklch(0.28 0.06 250)")}
              >
                <Twitter className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
                style={{ background: "oklch(0.28 0.06 250)" }}
                onMouseEnter={e => (e.currentTarget.style.background = "oklch(0.73 0.18 75)")}
                onMouseLeave={e => (e.currentTarget.style.background = "oklch(0.28 0.06 250)")}
              >
                <Facebook className="w-4 h-4 text-white" />
              </a>
            </div>
            {/* Certifications */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: "oklch(0.28 0.06 250)" }}>
                <Shield className="w-3.5 h-3.5" style={{ color: "oklch(0.73 0.18 75)" }} />
                <span className="text-xs font-semibold text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>RGPD</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: "oklch(0.28 0.06 250)" }}>
                <Award className="w-3.5 h-3.5" style={{ color: "oklch(0.73 0.18 75)" }} />
                <span className="text-xs font-semibold text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>Qualiopi</span>
              </div>
            </div>
          </div>

          {/* Expertises */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Nos Expertises
            </h4>
            <ul className="space-y-2.5">
              {expertisesLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}
                    className="text-sm flex items-center gap-1.5 transition-colors group"
                    style={{ color: "oklch(0.65 0.03 250)" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "oklch(0.73 0.18 75)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "oklch(0.65 0.03 250)")}
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Villes */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Recrutement par Ville
            </h4>
            <ul className="space-y-2.5">
              {villesLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}
                    className="text-sm flex items-center gap-1.5 transition-colors group"
                    style={{ color: "oklch(0.65 0.03 250)" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "oklch(0.73 0.18 75)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "oklch(0.65 0.03 250)")}
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Contact
            </h4>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "oklch(0.73 0.18 75)" }} />
                <span className="text-sm" style={{ color: "oklch(0.65 0.03 250)" }}>
                  15 Rue de la Formation<br />75008 Paris, France
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0" style={{ color: "oklch(0.73 0.18 75)" }} />
                <a href="tel:+33123456789" className="text-sm transition-colors"
                  style={{ color: "oklch(0.65 0.03 250)" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "oklch(0.73 0.18 75)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "oklch(0.65 0.03 250)")}
                >
                  +33 1 23 45 67 89
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 flex-shrink-0" style={{ color: "oklch(0.73 0.18 75)" }} />
                <a href="mailto:contact@nexytal-trainers.fr" className="text-sm transition-colors"
                  style={{ color: "oklch(0.65 0.03 250)" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "oklch(0.73 0.18 75)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "oklch(0.65 0.03 250)")}
                >
                  contact@nexytal-trainers.fr
                </a>
              </li>
            </ul>
            <Link href="/contact" className="btn-amber text-sm w-full justify-center">
              Nous contacter
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid oklch(0.28 0.06 250)" }}>
        <div className="container py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs" style={{ color: "oklch(0.5 0.03 250)" }}>
              © 2026 Nexytal Trainers. Tous droits réservés.
            </p>
            <div className="flex items-center gap-5">
              {["Mentions légales", "Politique de confidentialité", "CGU", "Cookies"].map((item) => (
                <Link key={item} href="#"
                  className="text-xs transition-colors"
                  style={{ color: "oklch(0.5 0.03 250)" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "oklch(0.73 0.18 75)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "oklch(0.5 0.03 250)")}
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
