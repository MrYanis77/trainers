/* ============================================================
   NEXYTAL TRAINERS — Page Ville SEO
   Template pour chaque ville : Paris, Lyon, Marseille, etc.
   ============================================================ */

import { Link, useParams } from "wouter";
import { MapPin, ArrowRight, CheckCircle2, Users, Star, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const VILLES_DATA: Record<string, {
  name: string; region: string; trainerCount: number;
  description: string; specificities: string[];
  faq: { q: string; a: string }[];
}> = {
  paris: {
    name: "Paris", region: "Île-de-France", trainerCount: 320,
    description: "Paris concentre le plus grand réseau de formateurs experts en France. Accédez à plus de 320 formateurs certifiés disponibles en Île-de-France pour vos projets de formation en présentiel ou distanciel.",
    specificities: ["Centre financier et technologique", "Accès aux grands groupes CAC 40", "Réseau de startups et scale-ups", "Nombreux centres de formation certifiés"],
    faq: [
      { q: "Combien de formateurs sont disponibles à Paris ?", a: "Plus de 320 formateurs certifiés sont référencés à Paris et en Île-de-France, couvrant tous les domaines IT, RH et management." },
      { q: "Proposez-vous des formations intra-entreprise à Paris ?", a: "Oui, nos formateurs se déplacent dans vos locaux parisiens ou interviennent à distance selon vos préférences." },
    ],
  },
  lyon: {
    name: "Lyon", region: "Auvergne-Rhône-Alpes", trainerCount: 180,
    description: "Lyon, deuxième pôle économique de France, dispose d'un réseau dense de formateurs experts. Trouvez le formateur idéal pour vos projets de formation à Lyon et en région Auvergne-Rhône-Alpes.",
    specificities: ["Pôle industriel et numérique", "Écosystème startup dynamique", "Proximité avec Grenoble (tech)", "Réseau de grandes écoles"],
    faq: [
      { q: "Combien de formateurs sont disponibles à Lyon ?", a: "Plus de 180 formateurs certifiés sont disponibles à Lyon et dans la région Auvergne-Rhône-Alpes." },
    ],
  },
  marseille: {
    name: "Marseille", region: "Provence-Alpes-Côte d'Azur", trainerCount: 120,
    description: "Marseille et la région PACA bénéficient d'un réseau croissant de formateurs experts. Recrutez les meilleurs formateurs pour vos besoins en formation à Marseille.",
    specificities: ["Pôle maritime et logistique", "Développement du numérique", "Proximité Nice et Sophia Antipolis", "Secteur tourisme et hôtellerie"],
    faq: [
      { q: "Combien de formateurs sont disponibles à Marseille ?", a: "Plus de 120 formateurs certifiés sont disponibles à Marseille et dans la région PACA." },
    ],
  },
  lille: {
    name: "Lille", region: "Hauts-de-France", trainerCount: 95,
    description: "Lille, carrefour européen, dispose d'un réseau de formateurs experts en pleine croissance. Accédez aux meilleurs profils pour vos formations dans les Hauts-de-France.",
    specificities: ["Carrefour Europe (France, Belgique, UK)", "Pôle commerce et distribution", "Forte présence des ESN", "Réseau universitaire dense"],
    faq: [
      { q: "Combien de formateurs sont disponibles à Lille ?", a: "Plus de 95 formateurs certifiés sont disponibles à Lille et dans les Hauts-de-France." },
    ],
  },
  bordeaux: {
    name: "Bordeaux", region: "Nouvelle-Aquitaine", trainerCount: 85,
    description: "Bordeaux, ville en plein essor numérique, offre un réseau de formateurs experts de qualité. Trouvez votre formateur idéal en Nouvelle-Aquitaine.",
    specificities: ["Pôle aéronautique et spatial", "Écosystème numérique en croissance", "Proximité Toulouse", "Secteur vitivinicole et agro-alimentaire"],
    faq: [
      { q: "Combien de formateurs sont disponibles à Bordeaux ?", a: "Plus de 85 formateurs certifiés sont disponibles à Bordeaux et en Nouvelle-Aquitaine." },
    ],
  },
  toulouse: {
    name: "Toulouse", region: "Occitanie", trainerCount: 110,
    description: "Toulouse, capitale de l'aéronautique et du spatial, dispose d'un réseau exceptionnel de formateurs techniques. Accédez aux meilleurs experts en Occitanie.",
    specificities: ["Capitale aéronautique européenne (Airbus)", "Pôle spatial (CNES, Thales Alenia)", "Forte présence IT et cybersécurité", "Réseau de grandes écoles d'ingénieurs"],
    faq: [
      { q: "Combien de formateurs sont disponibles à Toulouse ?", a: "Plus de 110 formateurs certifiés sont disponibles à Toulouse et en Occitanie." },
    ],
  },
  nantes: {
    name: "Nantes", region: "Pays de la Loire", trainerCount: 90,
    description: "Nantes, ville innovante et connectée, offre un réseau de formateurs experts en pleine expansion. Trouvez votre formateur en Pays de la Loire.",
    specificities: ["Pôle numérique et créatif", "Écosystème startup dynamique", "Secteur naval et énergies renouvelables", "Qualité de vie attractive pour les talents"],
    faq: [
      { q: "Combien de formateurs sont disponibles à Nantes ?", a: "Plus de 90 formateurs certifiés sont disponibles à Nantes et en Pays de la Loire." },
    ],
  },
  strasbourg: {
    name: "Strasbourg", region: "Grand Est", trainerCount: 75,
    description: "Strasbourg, capitale européenne, dispose d'un réseau de formateurs experts avec une dimension internationale. Accédez aux meilleurs profils dans le Grand Est.",
    specificities: ["Capitale des institutions européennes", "Dimension internationale et multilingue", "Pôle pharmaceutique et médical", "Proximité Allemagne et Suisse"],
    faq: [
      { q: "Combien de formateurs sont disponibles à Strasbourg ?", a: "Plus de 75 formateurs certifiés sont disponibles à Strasbourg et dans le Grand Est." },
    ],
  },
};

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-4 text-left gap-4">
        <span className="font-bold text-sm" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>{question}</span>
        {open ? <ChevronUp className="w-4 h-4 flex-shrink-0" style={{ color: "oklch(0.73 0.18 75)" }} /> : <ChevronDown className="w-4 h-4 flex-shrink-0 text-gray-400" />}
      </button>
      {open && <p className="pb-4 text-sm leading-relaxed" style={{ color: "oklch(0.5 0.04 250)" }}>{answer}</p>}
    </div>
  );
}

export default function VillePage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || "paris";
  const data = VILLES_DATA[slug] || VILLES_DATA.paris;

  const expertises = ["IA", "Cybersécurité", "Cloud", "Développement Web", "Data Science", "RH", "Management"];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="py-16" style={{ background: "oklch(0.22 0.06 250)" }}>
        <div className="container">
          <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "oklch(0.55 0.04 250)" }}>
            <Link href="/" className="hover:text-amber-400 transition-colors">Accueil</Link>
            <span>/</span>
            <span style={{ color: "oklch(0.73 0.18 75)" }}>Formateurs {data.name}</span>
          </div>
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-6 h-6" style={{ color: "oklch(0.73 0.18 75)" }} />
            <span className="text-sm font-semibold" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>{data.region}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Recrutement de formateurs à {data.name}
          </h1>
          <p className="text-base max-w-2xl mb-8" style={{ color: "oklch(0.7 0.03 250)" }}>{data.description}</p>
          <div className="flex flex-wrap gap-4 items-center">
            <Link href="/catalogue" className="btn-amber">
              Voir les formateurs <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-4 text-sm" style={{ color: "oklch(0.65 0.03 250)" }}>
              <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{data.trainerCount}+ formateurs</span>
              <span className="flex items-center gap-1.5"><Star className="w-4 h-4 star-filled" />4.8/5 moyen</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {/* Spécificités locales */}
            <div>
              <h2 className="section-title text-2xl font-black mb-6" style={{ color: "oklch(0.22 0.06 250)" }}>
                Expertise régionale {data.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.specificities.map((s) => (
                  <div key={s} className="flex items-center gap-3 p-4 rounded-xl" style={{ background: "oklch(0.97 0.005 250)" }}>
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: "oklch(0.73 0.18 75)" }} />
                    <span className="text-sm font-medium" style={{ color: "oklch(0.35 0.05 250)" }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Expertises disponibles */}
            <div>
              <h2 className="section-title text-2xl font-black mb-6" style={{ color: "oklch(0.22 0.06 250)" }}>
                Domaines de formation disponibles à {data.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {expertises.map((exp) => (
                  <Link key={exp} href={`/expertises/${exp.toLowerCase().replace(/ /g, "-")}`}
                    className="card-premium p-4 flex items-center justify-between group"
                  >
                    <span className="text-sm font-bold" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                      Formateur {exp} à {data.name}
                    </span>
                    <ArrowRight className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" style={{ color: "oklch(0.73 0.18 75)" }} />
                  </Link>
                ))}
              </div>
            </div>

            {/* FAQ locale */}
            <div>
              <h2 className="section-title text-2xl font-black mb-6" style={{ color: "oklch(0.22 0.06 250)" }}>
                FAQ — Recrutement de formateurs à {data.name}
              </h2>
              <div className="card-premium p-6">
                {data.faq.map((item) => (
                  <FaqItem key={item.q} question={item.q} answer={item.a} />
                ))}
                <FaqItem
                  question={`Comment trouver un formateur disponible à ${data.name} rapidement ?`}
                  answer={`Utilisez notre moteur de recherche et filtrez par région "${data.name}". Notre équipe vous propose des profils qualifiés sous 48h ouvrées.`}
                />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="card-premium p-6">
              <h3 className="font-black text-base mb-4" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                Trouver un formateur à {data.name}
              </h3>
              <div className="space-y-3 mb-5">
                {[
                  `${data.trainerCount}+ formateurs disponibles`,
                  "Mise en relation sous 48h",
                  "Présentiel & distanciel",
                  "Profils vérifiés & certifiés",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm" style={{ color: "oklch(0.4 0.04 250)" }}>
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "oklch(0.73 0.18 75)" }} />
                    {item}
                  </div>
                ))}
              </div>
              <Link href="/entreprises#demande" className="btn-amber w-full justify-center text-sm">
                Déposer ma demande <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="card-premium p-6">
              <h3 className="font-black text-base mb-4" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                Autres villes
              </h3>
              <div className="space-y-2">
                {Object.entries(VILLES_DATA).filter(([k]) => k !== slug).map(([k, v]) => (
                  <Link key={k} href={`/villes/${k}`}
                    className="flex items-center justify-between p-2.5 rounded-lg text-sm font-semibold transition-colors hover:bg-gray-50"
                    style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.35 0.05 250)" }}
                  >
                    <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" />{v.name}</span>
                    <span className="text-xs" style={{ color: "oklch(0.73 0.18 75)" }}>{v.trainerCount}+</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
