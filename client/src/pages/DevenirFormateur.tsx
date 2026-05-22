/* ============================================================
   NEXYTAL TRAINERS — Page Devenir Formateur Partenaire
   Avantages, missions, rémunération, FAQ, formulaire candidature
   ============================================================ */

import { useState } from "react";
import { Link } from "wouter";
import {
  CheckCircle2, ArrowRight, Euro, Calendar, Users, Award,
  Upload, Linkedin, FileText, ChevronDown, ChevronUp, Send,
  Star, Zap, Globe, Clock, TrendingUp, Shield
} from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const AVANTAGES = [
  { icon: Euro, title: "Rémunération attractive", desc: "TJM compétitif selon votre expertise. Paiement rapide sous 30 jours." },
  { icon: Calendar, title: "Missions régulières", desc: "Accès à un flux continu de missions dans votre domaine d'expertise." },
  { icon: Users, title: "Réseau professionnel", desc: "Rejoignez une communauté de 1200+ formateurs experts et partagez vos bonnes pratiques." },
  { icon: Shield, title: "Accompagnement administratif", desc: "Gestion des contrats, facturation et conformité légale prise en charge." },
  { icon: Globe, title: "Missions partout en France", desc: "Présentiel, distanciel ou hybride — choisissez vos modalités et zones géographiques." },
  { icon: TrendingUp, title: "Visibilité & notoriété", desc: "Profil mis en avant auprès de 500+ entreprises clientes actives." },
];

const DOMAINES = [
  "Intelligence Artificielle & Machine Learning", "Cybersécurité & Sécurité informatique",
  "Cloud Computing (AWS, Azure, GCP)", "DevOps & Infrastructure", "Développement Web & Mobile",
  "Data Science & Analytics", "Ressources Humaines", "Management & Leadership",
  "Bureautique & Outils digitaux", "Pédagogie & Ingénierie de formation",
];

const FAQ_ITEMS = [
  { q: "Quel est le processus de sélection ?", a: "Nous évaluons votre dossier en 3 étapes : analyse du CV et certifications, entretien de qualification avec notre équipe, et vérification des références clients. Le processus dure en moyenne 5 jours ouvrés." },
  { q: "Comment sont fixés les TJM ?", a: "Les TJM sont définis en accord avec vous, selon votre expertise, vos certifications et le marché. Nos formateurs gagnent en moyenne 650€ à 1200€/jour selon leur spécialité." },
  { q: "Puis-je refuser des missions ?", a: "Absolument. Vous êtes libre d'accepter ou de refuser toute proposition de mission. Nous respectons votre agenda et vos préférences." },
  { q: "Quels statuts juridiques sont acceptés ?", a: "Nous travaillons avec les auto-entrepreneurs, SASU, EURL et portage salarial. Notre équipe peut vous conseiller sur le statut le plus adapté." },
  { q: "Comment fonctionne la facturation ?", a: "Vous émettez votre facture après validation de la mission. Le paiement est effectué sous 30 jours. Nous gérons la relation client et le suivi administratif." },
];

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
      >
        <span className="font-bold text-base" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
          {question}
        </span>
        {open ? (
          <ChevronUp className="w-5 h-5 flex-shrink-0" style={{ color: "oklch(0.73 0.18 75)" }} />
        ) : (
          <ChevronDown className="w-5 h-5 flex-shrink-0" style={{ color: "oklch(0.5 0.04 250)" }} />
        )}
      </button>
      {open && (
        <p className="pb-5 text-sm leading-relaxed" style={{ color: "oklch(0.5 0.04 250)" }}>{answer}</p>
      )}
    </div>
  );
}

export default function DevenirFormateur() {
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    linkedin: "", expertise: "", experience: "", tjm: "",
    modality: "", message: "", certifications: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 relative overflow-hidden" style={{ background: "oklch(0.22 0.06 250)" }}>
        <div className="absolute inset-0 bg-dot-pattern opacity-20" />
        <div className="container relative z-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>
              Rejoignez notre réseau
            </p>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.03em" }}>
              Devenez formateur partenaire Nexytal Trainers
            </h1>
            <p className="text-base mb-8" style={{ color: "oklch(0.72 0.03 250)" }}>
              Rejoignez le réseau de référence des formateurs experts en France. Missions régulières,
              rémunération attractive et accompagnement administratif complet.
            </p>
            <div className="flex items-center gap-6">
              <a href="#candidature" className="btn-amber">
                Postuler maintenant <ArrowRight className="w-4 h-4" />
              </a>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["AM", "IF", "KB", "SL"].map((a) => (
                    <div key={a} className="w-8 h-8 rounded-full border-2 border-navy flex items-center justify-center text-xs font-black text-white"
                      style={{ background: "oklch(0.35 0.07 250)", borderColor: "oklch(0.22 0.06 250)", fontFamily: "'Outfit', sans-serif" }}
                    >
                      {a}
                    </div>
                  ))}
                </div>
                <span className="text-sm" style={{ color: "oklch(0.65 0.03 250)" }}>1200+ formateurs nous ont rejoint</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-14">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>Vos Avantages</p>
            <h2 className="text-3xl md:text-4xl font-black" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
              Pourquoi rejoindre Nexytal Trainers ?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {AVANTAGES.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="card-premium p-6">
                <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center" style={{ background: "oklch(0.73 0.18 75 / 0.1)" }}>
                  <Icon className="w-6 h-6" style={{ color: "oklch(0.73 0.18 75)" }} />
                </div>
                <h3 className="font-black text-base mb-2" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "oklch(0.5 0.04 250)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domaines recherchés */}
      <section className="py-20" style={{ background: "oklch(0.97 0.005 250)" }}>
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>Domaines Recherchés</p>
            <h2 className="text-3xl font-black" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
              Nous recrutons dans tous les domaines
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 justify-center max-w-3xl mx-auto">
            {DOMAINES.map((d) => (
              <span key={d} className="px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all cursor-default"
                style={{
                  borderColor: "oklch(0.22 0.06 250)",
                  color: "oklch(0.22 0.06 250)",
                  fontFamily: "'Outfit', sans-serif"
                }}
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Rémunération */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>Rémunération</p>
            <h2 className="text-3xl font-black" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
              Des TJM compétitifs selon votre expertise
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { level: "Junior", range: "400 – 600€", desc: "2-5 ans d'expérience, certifications de base", color: "oklch(0.65 0.12 250)" },
              { level: "Senior", range: "650 – 900€", desc: "6-12 ans d'expérience, certifications avancées", color: "oklch(0.22 0.06 250)", featured: true },
              { level: "Expert", range: "900 – 1400€", desc: "12+ ans, certifications premium, références top", color: "oklch(0.55 0.12 75)" },
            ].map(({ level, range, desc, color, featured }) => (
              <div key={level} className={`card-premium p-8 text-center`}
                style={featured ? { outline: "2px solid oklch(0.73 0.18 75)", outlineOffset: "-2px" } : {}}
              >
                {featured && (
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold mb-4"
                    style={{ background: "oklch(0.73 0.18 75)", color: "oklch(0.15 0.05 250)", fontFamily: "'Outfit', sans-serif" }}
                  >
                    <Star className="w-3 h-3" /> Le plus demandé
                  </div>
                )}
                <div className="text-lg font-black mb-2" style={{ fontFamily: "'Outfit', sans-serif", color }}>{level}</div>
                <div className="text-3xl font-black mb-1" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>{range}</div>
                <div className="text-xs text-gray-400 mb-1">par jour</div>
                <p className="text-xs mt-3" style={{ color: "oklch(0.55 0.04 250)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" style={{ background: "oklch(0.97 0.005 250)" }}>
        <div className="container max-w-2xl">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>FAQ</p>
            <h2 className="text-3xl font-black" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
              Questions fréquentes
            </h2>
          </div>
          <div className="card-premium p-8">
            {FAQ_ITEMS.map((item) => (
              <FaqItem key={item.q} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire de candidature */}
      <section id="candidature" className="py-20">
        <div className="container max-w-2xl">
          <div className="text-center mb-10">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>Candidature</p>
            <h2 className="text-3xl font-black mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
              Rejoignez notre réseau
            </h2>
            <p className="text-sm" style={{ color: "oklch(0.5 0.04 250)" }}>
              Remplissez le formulaire ci-dessous. Notre équipe vous contactera sous 48h.
            </p>
          </div>

          {submitted ? (
            <div className="card-premium p-12 text-center">
              <CheckCircle2 className="w-16 h-16 mx-auto mb-4" style={{ color: "oklch(0.65 0.2 145)" }} />
              <h3 className="text-2xl font-black mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                Candidature reçue !
              </h3>
              <p className="text-sm mb-6" style={{ color: "oklch(0.5 0.04 250)" }}>
                Merci pour votre intérêt. Notre équipe examinera votre profil et vous recontactera sous 48h.
              </p>
              <Link href="/" className="btn-amber">Retour à l'accueil</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card-premium p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>Prénom *</label>
                  <input type="text" required placeholder="Votre prénom" value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} className="input-premium" />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>Nom *</label>
                  <input type="text" required placeholder="Votre nom" value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} className="input-premium" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>Email *</label>
                  <input type="email" required placeholder="votre@email.com" value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input-premium" />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>Téléphone</label>
                  <input type="tel" placeholder="+33 6 00 00 00 00" value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="input-premium" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
                  <Linkedin className="w-3.5 h-3.5 inline mr-1" />Profil LinkedIn
                </label>
                <input type="url" placeholder="https://linkedin.com/in/votre-profil" value={formData.linkedin}
                  onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })} className="input-premium" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
                  Domaine d'expertise principal *
                </label>
                <div className="relative">
                  <select required value={formData.expertise} onChange={(e) => setFormData({ ...formData, expertise: e.target.value })} className="input-premium pr-8 appearance-none">
                    <option value="">Sélectionner votre domaine</option>
                    {DOMAINES.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-gray-400" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>Années d'expérience *</label>
                  <div className="relative">
                    <select required value={formData.experience} onChange={(e) => setFormData({ ...formData, experience: e.target.value })} className="input-premium pr-8 appearance-none">
                      <option value="">Sélectionner</option>
                      {["1-2 ans", "3-5 ans", "6-10 ans", "11-15 ans", "15+ ans"].map((e) => <option key={e} value={e}>{e}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-gray-400" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>TJM souhaité (€/jour)</label>
                  <input type="number" placeholder="Ex: 750" value={formData.tjm}
                    onChange={(e) => setFormData({ ...formData, tjm: e.target.value })} className="input-premium" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
                  Certifications principales
                </label>
                <input type="text" placeholder="Ex: CISSP, AWS Solutions Architect, CKA..." value={formData.certifications}
                  onChange={(e) => setFormData({ ...formData, certifications: e.target.value })} className="input-premium" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
                  Présentation & motivations
                </label>
                <textarea rows={4} placeholder="Décrivez votre parcours, vos spécialités et ce qui vous motive à rejoindre Nexytal Trainers..."
                  value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="input-premium resize-none" />
              </div>
              {/* Upload area */}
              <div className="border-2 border-dashed rounded-xl p-6 text-center transition-colors"
                style={{ borderColor: "oklch(0.88 0.01 250)" }}
              >
                <Upload className="w-8 h-8 mx-auto mb-2" style={{ color: "oklch(0.6 0.04 250)" }} />
                <p className="text-sm font-semibold mb-1" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.4 0.04 250)" }}>
                  Joindre votre CV / Portfolio
                </p>
                <p className="text-xs" style={{ color: "oklch(0.6 0.04 250)" }}>PDF, DOC, DOCX — Max 10 Mo</p>
                <button type="button" className="mt-3 text-xs font-bold px-4 py-2 rounded-lg transition-colors"
                  style={{ background: "oklch(0.94 0.01 250)", color: "oklch(0.22 0.06 250)", fontFamily: "'Outfit', sans-serif" }}
                >
                  Parcourir les fichiers
                </button>
              </div>
              <button type="submit" className="btn-amber w-full justify-center py-4 text-base">
                Envoyer ma candidature <Send className="w-5 h-5" />
              </button>
              <p className="text-xs text-center" style={{ color: "oklch(0.6 0.04 250)" }}>
                En soumettant ce formulaire, vous acceptez notre politique de confidentialité et nos CGU.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
