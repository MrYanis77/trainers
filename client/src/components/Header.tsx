/* ============================================================
   NEXYTAL TRAINERS — Header Component
   Sticky header with mega-menu, mobile drawer, CTA buttons
   Design: Bleu nuit / Blanc / Orange ambre
   ============================================================ */

import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import {
  ChevronDown, Menu, X, Users, Building2, BookOpen, Brain,
  Shield, Cloud, Code2, BarChart3, Briefcase, MapPin, Phone,
  Mail, ArrowRight, Zap, Star, Globe
} from "lucide-react";

const expertises = [
  { icon: Brain, label: "Formateur IA", href: "/expertises/ia", desc: "Intelligence artificielle & Machine Learning" },
  { icon: Shield, label: "Formateur Cybersécurité", href: "/expertises/cybersecurite", desc: "Sécurité informatique & conformité" },
  { icon: Cloud, label: "Formateur Cloud", href: "/expertises/cloud", desc: "AWS, Azure, GCP & DevOps" },
  { icon: Code2, label: "Formateur Développeur Web", href: "/expertises/dev-web", desc: "Frontend, Backend & Full-Stack" },
  { icon: BarChart3, label: "Formateur Data Analyst", href: "/expertises/data", desc: "Data Science & Business Intelligence" },
  { icon: Briefcase, label: "Formateur RH", href: "/expertises/rh", desc: "Ressources humaines & GPEC" },
  { icon: Users, label: "Formateur Management", href: "/expertises/management", desc: "Leadership & conduite du changement" },
  { icon: Globe, label: "Formateur Bureautique", href: "/expertises/bureautique", desc: "Office 365, Google Workspace" },
];

const villes = ["Paris", "Lyon", "Marseille", "Lille", "Bordeaux", "Toulouse", "Nantes", "Strasbourg"];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenu, setMegaMenu] = useState<string | null>(null);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaMenu(null);
  }, [location]);

  const navItems = [
    { label: "Formateurs", href: "/catalogue", hasMenu: false },
    { label: "Expertises", href: "/expertises", hasMenu: "expertises" },
    { label: "Entreprises", href: "/entreprises", hasMenu: false },
    { label: "Devenir Formateur", href: "/devenir-formateur", hasMenu: false },
    { label: "Blog", href: "/blog", hasMenu: false },
  ];

  return (
    <>
      <header
        className={`header-sticky transition-all duration-300 ${
          scrolled
            ? "bg-white/95 shadow-lg shadow-navy/10 border-b border-gray-100"
            : "bg-white/90"
        }`}
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <div className="container">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "oklch(0.22 0.06 250)" }}>
                <Zap className="w-5 h-5" style={{ color: "oklch(0.73 0.18 75)" }} />
              </div>
              <div>
                <span className="font-black text-xl tracking-tight" style={{ color: "oklch(0.22 0.06 250)", fontFamily: "'Outfit', sans-serif" }}>
                  Nexytal
                </span>
                <span className="font-black text-xl tracking-tight" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>
                  {" "}Trainers
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.hasMenu ? setMegaMenu(item.hasMenu as string) : setMegaMenu(null)}
                  onMouseLeave={() => setMegaMenu(null)}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-semibold transition-all duration-150 ${
                      location === item.href
                        ? "text-amber-500 bg-amber-50"
                        : "text-gray-700 hover:text-navy hover:bg-gray-50"
                    }`}
                    style={{
                      color: location === item.href ? "oklch(0.73 0.18 75)" : undefined,
                    }}
                  >
                    {item.label}
                    {item.hasMenu && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                  </Link>

                  {/* Mega Menu — Expertises */}
                  {item.hasMenu === "expertises" && megaMenu === "expertises" && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[640px] bg-white rounded-xl shadow-2xl border border-gray-100 p-6 z-50"
                      style={{ boxShadow: "0 20px 60px oklch(0.22 0.06 250 / 0.15)" }}
                    >
                      <div className="grid grid-cols-2 gap-2">
                        {expertises.map((exp) => (
                          <Link
                            key={exp.label}
                            href={exp.href}
                            className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                          >
                            <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                              style={{ background: "oklch(0.94 0.01 250)" }}
                            >
                              <exp.icon className="w-4.5 h-4.5" style={{ color: "oklch(0.22 0.06 250)" }} />
                            </div>
                            <div>
                              <div className="text-sm font-700 text-gray-900 group-hover:text-navy transition-colors" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}>
                                {exp.label}
                              </div>
                              <div className="text-xs text-gray-500 mt-0.5">{exp.desc}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Recrutement par ville</p>
                            <div className="flex flex-wrap gap-1.5">
                              {villes.map((v) => (
                                <Link key={v} href={`/villes/${v.toLowerCase()}`}
                                  className="text-xs px-2.5 py-1 rounded-full border border-gray-200 text-gray-600 hover:border-navy hover:text-navy transition-colors"
                                  style={{ fontFamily: "'Outfit', sans-serif" }}
                                >
                                  {v}
                                </Link>
                              ))}
                            </div>
                          </div>
                          <Link href="/catalogue" className="flex items-center gap-1.5 text-sm font-bold transition-colors"
                            style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}
                          >
                            Voir tous les formateurs <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Link href="/contact" className="text-sm font-semibold px-4 py-2 rounded-md transition-all duration-150 hover:bg-gray-50"
                style={{ color: "oklch(0.22 0.06 250)", fontFamily: "'Outfit', sans-serif" }}
              >
                Contact
              </Link>
              <Link href="/entreprises#demande" className="btn-amber text-sm">
                Trouver un formateur
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-md"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" style={{ color: "oklch(0.22 0.06 250)" }} />
              ) : (
                <Menu className="w-6 h-6" style={{ color: "oklch(0.22 0.06 250)" }} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" style={{ top: "64px" }}>
          <div className="absolute inset-0 bg-black/30" onClick={() => setMobileOpen(false)} />
          <div className="absolute top-0 left-0 right-0 bg-white shadow-xl max-h-[80vh] overflow-y-auto">
            <nav className="p-4 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between px-4 py-3 rounded-lg text-base font-semibold text-gray-800 hover:bg-gray-50 transition-colors"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {item.label}
                  <ArrowRight className="w-4 h-4 opacity-40" />
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-100 space-y-2">
                <Link href="/entreprises#demande" className="btn-amber w-full justify-center text-sm">
                  Trouver un formateur
                </Link>
                <Link href="/devenir-formateur" className="btn-navy-outline w-full justify-center text-sm">
                  Devenir formateur partenaire
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
