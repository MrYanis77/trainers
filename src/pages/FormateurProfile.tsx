/* ============================================================
   NEXYTAL TRAINERS — Page Profil Formateur
   Profil détaillé avec compétences, certifications, avis, CTA
   ============================================================ */

import { Link, useParams } from "wouter";
import {
  Star, MapPin, Briefcase, Award, CheckCircle2, ArrowRight,
  Clock, Euro, Globe, Monitor, Users, Quote, Download, Mail
} from "lucide-react";

const TRAINER = {
  id: 1, name: "Alexandre Moreau", title: "Expert IA & Machine Learning",
  tagline: "Formateur certifié AWS ML & Google Cloud AI — 12 ans d'expérience en entreprise",
  expertise: ["IA", "Machine Learning", "Python", "LLM", "NLP", "Deep Learning", "MLOps", "TensorFlow", "PyTorch", "IA Générative"],
  region: "Paris", availability: "available", tjm: "850",
  experience: 12, rating: 4.9, reviews: 47,
  certifications: ["AWS ML Specialty", "Google Cloud AI Professional", "TensorFlow Developer Certificate", "Databricks ML Associate"],
  modalities: ["présentiel", "distanciel"],
  avatar: "AM",
  bio: `Alexandre est un expert en intelligence artificielle avec 12 ans d'expérience dans des environnements corporate exigeants (CAC 40, startups tech). Ancien Data Scientist chez BNP Paribas et consultant IA chez Capgemini, il forme aujourd'hui des équipes techniques et managériales aux enjeux de l'IA.

Ses formations combinent théorie solide, cas pratiques réels et pédagogie adaptée au niveau des participants. Il intervient en français et en anglais.`,
  formations: [
    { title: "Introduction à l'IA pour les managers", duration: "1 jour", level: "Débutant", participants: "8-15" },
    { title: "Machine Learning avec Python", duration: "3 jours", level: "Intermédiaire", participants: "6-12" },
    { title: "LLM & IA Générative en entreprise", duration: "2 jours", level: "Avancé", participants: "6-10" },
    { title: "MLOps & déploiement de modèles", duration: "2 jours", level: "Expert", participants: "4-8" },
  ],
  avis: [
    { name: "Marie D.", company: "BNP Paribas", rating: 5, text: "Formation excellente, très pratique et adaptée à notre contexte bancaire. Alexandre maîtrise parfaitement son sujet et sait vulgariser pour des non-techniciens." },
    { name: "Thomas B.", company: "Orange", rating: 5, text: "Formateur exceptionnel. La formation ML Python était très complète avec de nombreux exercices pratiques. Je recommande vivement." },
    { name: "Sophie M.", company: "Capgemini", rating: 5, text: "Alexandre a su adapter le contenu à notre niveau et nos besoins spécifiques. Très professionnel et pédagogue." },
  ],
};

export default function FormateurProfile() {
  const params = useParams<{ id: string }>();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="py-12" style={{ background: "oklch(0.22 0.06 250)" }}>
        <div className="container">
          <div className="flex items-center gap-2 text-sm mb-6" style={{ color: "oklch(0.55 0.04 250)" }}>
            <Link href="/" className="hover:text-amber-400 transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/catalogue" className="hover:text-amber-400 transition-colors">Catalogue</Link>
            <span>/</span>
            <span style={{ color: "oklch(0.73 0.18 75)" }}>{TRAINER.name}</span>
          </div>
          <div className="flex flex-col md:flex-row items-start gap-8">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center font-black text-3xl text-white flex-shrink-0"
              style={{ background: "oklch(0.35 0.08 250)", fontFamily: "'Outfit', sans-serif" }}
            >
              {TRAINER.avatar}
            </div>
            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-black text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>{TRAINER.name}</h1>
                <span className="flex items-center gap-1.5">
                  <span className={`availability-dot ${TRAINER.availability}`} />
                  <span className="text-sm font-semibold" style={{ color: "oklch(0.65 0.03 250)" }}>Disponible</span>
                </span>
              </div>
              <p className="text-lg font-semibold mb-2" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>{TRAINER.title}</p>
              <p className="text-sm mb-4" style={{ color: "oklch(0.65 0.03 250)" }}>{TRAINER.tagline}</p>
              <div className="flex flex-wrap items-center gap-5 text-sm" style={{ color: "oklch(0.65 0.03 250)" }}>
                <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{TRAINER.region}</span>
                <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4" />{TRAINER.experience} ans d'expérience</span>
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 star-filled" />{TRAINER.rating}/5 ({TRAINER.reviews} avis)</span>
                <span className="flex items-center gap-1.5"><Euro className="w-4 h-4" />{TRAINER.tjm}€/jour</span>
              </div>
            </div>
            {/* CTA */}
            <div className="flex flex-col gap-3 flex-shrink-0">
              <Link href="/entreprises#demande" className="btn-amber">
                Contacter ce formateur <ArrowRight className="w-4 h-4" />
              </Link>
              <button className="btn-white-outline text-sm">
                <Download className="w-4 h-4" /> Télécharger le profil
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {/* Bio */}
            <div>
              <h2 className="section-title text-xl font-black mb-4" style={{ color: "oklch(0.22 0.06 250)" }}>À propos</h2>
              <div className="prose prose-sm max-w-none">
                {TRAINER.bio.split("\n\n").map((p, i) => (
                  <p key={i} className="text-sm leading-relaxed mb-3" style={{ color: "oklch(0.4 0.04 250)" }}>{p}</p>
                ))}
              </div>
            </div>

            {/* Compétences */}
            <div>
              <h2 className="section-title text-xl font-black mb-4" style={{ color: "oklch(0.22 0.06 250)" }}>Compétences</h2>
              <div className="flex flex-wrap gap-2">
                {TRAINER.expertise.map((e) => <span key={e} className="skill-badge">{e}</span>)}
              </div>
            </div>

            {/* Formations proposées */}
            <div>
              <h2 className="section-title text-xl font-black mb-4" style={{ color: "oklch(0.22 0.06 250)" }}>Formations proposées</h2>
              <div className="space-y-3">
                {TRAINER.formations.map((f) => (
                  <div key={f.title} className="card-premium p-5 flex items-center gap-5">
                    <div className="flex-1">
                      <h3 className="font-bold text-base mb-1" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>{f.title}</h3>
                      <div className="flex items-center gap-4 text-xs" style={{ color: "oklch(0.55 0.04 250)" }}>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{f.duration}</span>
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" />{f.participants} participants</span>
                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold"
                          style={{ background: "oklch(0.94 0.01 250)", color: "oklch(0.35 0.05 250)", fontFamily: "'Outfit', sans-serif" }}
                        >
                          {f.level}
                        </span>
                      </div>
                    </div>
                    <Link href="/entreprises#demande" className="btn-amber text-sm px-4 py-2 whitespace-nowrap">
                      Demander
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Avis clients */}
            <div>
              <h2 className="section-title text-xl font-black mb-4" style={{ color: "oklch(0.22 0.06 250)" }}>
                Avis clients ({TRAINER.reviews})
              </h2>
              <div className="space-y-4">
                {TRAINER.avis.map((avis) => (
                  <div key={avis.name} className="card-premium p-6">
                    <Quote className="w-6 h-6 mb-3 opacity-20" style={{ color: "oklch(0.22 0.06 250)" }} />
                    <p className="text-sm leading-relaxed mb-4" style={{ color: "oklch(0.4 0.04 250)" }}>{avis.text}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white"
                          style={{ background: "oklch(0.22 0.06 250)", fontFamily: "'Outfit', sans-serif" }}
                        >
                          {avis.name.charAt(0)}
                        </div>
                        <div>
                          <div className="text-xs font-bold" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>{avis.name}</div>
                          <div className="text-xs" style={{ color: "oklch(0.6 0.04 250)" }}>{avis.company}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: avis.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current star-filled" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            {/* Quick info */}
            <div className="card-premium p-6">
              <h3 className="font-black text-base mb-4" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>Informations</h3>
              <div className="space-y-3">
                {[
                  { icon: Euro, label: "TJM", value: `${TRAINER.tjm}€/jour` },
                  { icon: MapPin, label: "Localisation", value: TRAINER.region },
                  { icon: Briefcase, label: "Expérience", value: `${TRAINER.experience} ans` },
                  { icon: Monitor, label: "Modalités", value: TRAINER.modalities.join(", ") },
                  { icon: Globe, label: "Langues", value: "Français, Anglais" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <span className="flex items-center gap-2 text-sm" style={{ color: "oklch(0.55 0.04 250)" }}>
                      <Icon className="w-4 h-4" style={{ color: "oklch(0.73 0.18 75)" }} />{label}
                    </span>
                    <span className="text-sm font-semibold" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="card-premium p-6">
              <h3 className="font-black text-base mb-4" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>Certifications</h3>
              <div className="space-y-2">
                {TRAINER.certifications.map((cert) => (
                  <div key={cert} className="flex items-center gap-2 text-sm" style={{ color: "oklch(0.4 0.04 250)" }}>
                    <Award className="w-4 h-4 flex-shrink-0" style={{ color: "oklch(0.73 0.18 75)" }} />
                    {cert}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="p-6 rounded-xl" style={{ background: "oklch(0.22 0.06 250)" }}>
              <h3 className="font-black text-base text-white mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Intéressé par ce profil ?
              </h3>
              <p className="text-xs mb-4" style={{ color: "oklch(0.65 0.03 250)" }}>
                Contactez notre équipe pour organiser une mission avec {TRAINER.name.split(" ")[0]}.
              </p>
              <Link href="/entreprises#demande" className="btn-amber text-sm w-full justify-center mb-2">
                Demander ce formateur
              </Link>
              <button className="btn-white-outline text-sm w-full justify-center">
                <Mail className="w-4 h-4" /> Envoyer un message
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
