/* ============================================================
   NEXYTAL TRAINERS — Page Entreprises
   Enjeux RH, avantages, étude de cas, formulaire de demande
   ============================================================ */

import { useState } from "react";
import { Link } from "wouter";
import {
  CheckCircle2, ArrowRight, Clock, Shield, TrendingUp, Users,
  Star, Quote, Building2, Zap, Award, BarChart3, Target,
  ChevronDown, Send, Phone, Mail
} from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function FeatureCard({ icon: Icon, title, desc, delay }: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>; title: string; desc: string; delay: number;
}) {
  const { ref, visible } = useScrollReveal(0.1);
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="card-premium p-6"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s cubic-bezier(0.23,1,0.32,1) ${delay}ms`
      }}
    >
      <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center" style={{ background: "oklch(0.73 0.18 75 / 0.1)" }}>
        <Icon className="w-6 h-6" style={{ color: "oklch(0.73 0.18 75)" }} />
      </div>
      <h3 className="font-black text-base mb-2" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>{title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: "oklch(0.5 0.04 250)" }}>{desc}</p>
    </div>
  );
}

export default function Entreprises() {
  const [formStep, setFormStep] = useState(1);
  const [formData, setFormData] = useState({
    company: "", contact: "", email: "", phone: "",
    expertise: "", duration: "", participants: "", modality: "", budget: "", message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const features = [
    { icon: Clock, title: "Mise en relation en 48h", desc: "Notre équipe vous propose des profils qualifiés sous 48 heures ouvrées, avec un matching IA précis.", delay: 0 },
    { icon: Shield, title: "Profils vérifiés & certifiés", desc: "Chaque formateur est audité : certifications, expérience, références clients et qualité pédagogique.", delay: 80 },
    { icon: Users, title: "Réseau national de 1200+ experts", desc: "Accédez au plus grand réseau de formateurs indépendants en France, dans tous les domaines.", delay: 160 },
    { icon: TrendingUp, title: "Suivi qualité garanti", desc: "Évaluation post-mission, indicateurs de satisfaction et garantie de remplacement si nécessaire.", delay: 240 },
    { icon: Building2, title: "Gestion administrative simplifiée", desc: "Contrats, facturation, conformité légale — nous gérons tout pour vous.", delay: 320 },
    { icon: Award, title: "Conformité Qualiopi", desc: "Nos formateurs répondent aux exigences Qualiopi pour vos financements OPCO et CPF.", delay: 400 },
  ];

  const caseStudy = {
    company: "Groupe Nexans",
    challenge: "Former 200 collaborateurs aux outils IA en 3 mois, avec des profils très hétérogènes.",
    solution: "Nexytal Trainers a sourcé 4 formateurs IA spécialisés en 72h, avec des parcours personnalisés par niveau.",
    results: ["98% de satisfaction", "200 collaborateurs formés", "3 mois de délai respecté", "ROI mesuré +40%"]
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20" style={{ background: "oklch(0.22 0.06 250)" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>
                Pour les Entreprises
              </p>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.03em" }}>
                Trouvez le formateur expert dont vous avez besoin
              </h1>
              <p className="text-base mb-8" style={{ color: "oklch(0.72 0.03 250)" }}>
                Nexytal Trainers vous connecte avec les meilleurs formateurs indépendants en France.
                Recrutement, mise à disposition, staffing pédagogique — nous gérons tout.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#demande" className="btn-amber">
                  Déposer ma demande <ArrowRight className="w-4 h-4" />
                </a>
                <Link href="/catalogue" className="btn-white-outline">
                  Parcourir les formateurs
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "48h", label: "Délai moyen de mise en relation" },
                { value: "98%", label: "Taux de satisfaction client" },
                { value: "1200+", label: "Formateurs dans notre réseau" },
                { value: "500+", label: "Entreprises clientes" },
              ].map(({ value, label }) => (
                <div key={label} className="p-5 rounded-xl text-center" style={{ background: "oklch(0.28 0.06 250)" }}>
                  <div className="text-3xl font-black mb-1" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.73 0.18 75)" }}>{value}</div>
                  <div className="text-xs" style={{ color: "oklch(0.65 0.03 250)" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enjeux RH */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-14">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>Enjeux RH Formation</p>
            <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
              Pourquoi choisir Nexytal Trainers ?
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: "oklch(0.5 0.04 250)" }}>
              La pénurie de formateurs qualifiés est un défi majeur. Nous le résolvons pour vous.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => <FeatureCard key={f.title} {...f} />)}
          </div>
        </div>
      </section>

      {/* Étude de cas */}
      <section className="py-20" style={{ background: "oklch(0.97 0.005 250)" }}>
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>Étude de Cas</p>
            <h2 className="text-3xl font-black" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
              Résultats concrets pour nos clients
            </h2>
          </div>
          <div className="max-w-4xl mx-auto card-premium p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-white text-sm" style={{ background: "oklch(0.22 0.06 250)", fontFamily: "'Outfit', sans-serif" }}>GN</div>
              <div>
                <div className="font-black text-lg" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>{caseStudy.company}</div>
                <div className="text-sm text-gray-500">Industrie · 5000+ collaborateurs</div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h4 className="text-sm font-black uppercase tracking-wider mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.73 0.18 75)" }}>Défi</h4>
                <p className="text-sm leading-relaxed" style={{ color: "oklch(0.4 0.04 250)" }}>{caseStudy.challenge}</p>
              </div>
              <div>
                <h4 className="text-sm font-black uppercase tracking-wider mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.73 0.18 75)" }}>Solution</h4>
                <p className="text-sm leading-relaxed" style={{ color: "oklch(0.4 0.04 250)" }}>{caseStudy.solution}</p>
              </div>
              <div>
                <h4 className="text-sm font-black uppercase tracking-wider mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.73 0.18 75)" }}>Résultats</h4>
                <ul className="space-y-2">
                  {caseStudy.results.map((r) => (
                    <li key={r} className="flex items-center gap-2 text-sm" style={{ color: "oklch(0.4 0.04 250)" }}>
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "oklch(0.73 0.18 75)" }} />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulaire de demande */}
      <section id="demande" className="py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>Demande Rapide</p>
              <h2 className="text-3xl font-black mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                Décrivez votre besoin
              </h2>
              <p className="text-sm" style={{ color: "oklch(0.5 0.04 250)" }}>
                Réponse garantie sous 48h ouvrées avec des profils qualifiés.
              </p>
            </div>

            {submitted ? (
              <div className="card-premium p-12 text-center">
                <CheckCircle2 className="w-16 h-16 mx-auto mb-4" style={{ color: "oklch(0.65 0.2 145)" }} />
                <h3 className="text-2xl font-black mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                  Demande envoyée !
                </h3>
                <p className="text-sm mb-6" style={{ color: "oklch(0.5 0.04 250)" }}>
                  Notre équipe vous contactera sous 48h avec des profils adaptés à votre besoin.
                </p>
                <Link href="/catalogue" className="btn-amber">
                  Parcourir le catalogue en attendant
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card-premium p-8 space-y-5">
                {/* Step indicator */}
                <div className="flex items-center gap-2 mb-6">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all"
                        style={{
                          background: formStep >= s ? "oklch(0.22 0.06 250)" : "oklch(0.94 0.01 250)",
                          color: formStep >= s ? "white" : "oklch(0.5 0.04 250)",
                          fontFamily: "'Outfit', sans-serif"
                        }}
                      >
                        {s}
                      </div>
                      {s < 3 && <div className="flex-1 h-px w-8" style={{ background: formStep > s ? "oklch(0.22 0.06 250)" : "oklch(0.88 0.01 250)" }} />}
                    </div>
                  ))}
                  <span className="text-xs ml-2 font-semibold" style={{ color: "oklch(0.5 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
                    Étape {formStep}/3
                  </span>
                </div>

                {formStep === 1 && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
                          Entreprise *
                        </label>
                        <input type="text" required placeholder="Nom de votre entreprise"
                          value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="input-premium" />
                      </div>
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
                          Contact *
                        </label>
                        <input type="text" required placeholder="Votre nom et prénom"
                          value={formData.contact} onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                          className="input-premium" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>Email *</label>
                        <input type="email" required placeholder="votre@email.com"
                          value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="input-premium" />
                      </div>
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>Téléphone</label>
                        <input type="tel" placeholder="+33 6 00 00 00 00"
                          value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="input-premium" />
                      </div>
                    </div>
                    <button type="button" onClick={() => setFormStep(2)} className="btn-amber w-full justify-center">
                      Continuer <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                {formStep === 2 && (
                  <>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
                        Domaine d'expertise recherché *
                      </label>
                      <div className="relative">
                        <select required value={formData.expertise} onChange={(e) => setFormData({ ...formData, expertise: e.target.value })} className="input-premium pr-8 appearance-none">
                          <option value="">Sélectionner un domaine</option>
                          {["IA & Machine Learning", "Cybersécurité", "Cloud & DevOps", "Développement Web", "Data Science", "RH & Management", "Bureautique", "Autre"].map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-gray-400" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>Durée estimée</label>
                        <div className="relative">
                          <select value={formData.duration} onChange={(e) => setFormData({ ...formData, duration: e.target.value })} className="input-premium pr-8 appearance-none">
                            <option value="">Sélectionner</option>
                            {["1 jour", "2-3 jours", "1 semaine", "2-4 semaines", "1-3 mois", "3+ mois"].map((d) => (
                              <option key={d} value={d}>{d}</option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-gray-400" />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>Modalité</label>
                        <div className="relative">
                          <select value={formData.modality} onChange={(e) => setFormData({ ...formData, modality: e.target.value })} className="input-premium pr-8 appearance-none">
                            <option value="">Sélectionner</option>
                            {["Présentiel", "Distanciel", "Hybride"].map((m) => (
                              <option key={m} value={m}>{m}</option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-gray-400" />
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setFormStep(1)} className="btn-navy-outline flex-1 justify-center">
                        Retour
                      </button>
                      <button type="button" onClick={() => setFormStep(3)} className="btn-amber flex-1 justify-center">
                        Continuer <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}

                {formStep === 3 && (
                  <>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
                        Décrivez votre besoin en détail
                      </label>
                      <textarea
                        rows={5}
                        placeholder="Contexte, objectifs pédagogiques, niveau des participants, contraintes particulières..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="input-premium resize-none"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setFormStep(2)} className="btn-navy-outline flex-1 justify-center">
                        Retour
                      </button>
                      <button type="submit" className="btn-amber flex-1 justify-center">
                        Envoyer ma demande <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
