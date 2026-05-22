/* ============================================================
   NEXYTAL TRAINERS — Page Article de Blog
   Article détaillé avec sidebar, tags, CTA
   ============================================================ */

import { Link, useParams } from "wouter";
import { ArrowLeft, Clock, User, Tag, ArrowRight, ChevronRight } from "lucide-react";

const ARTICLES: Record<string, {
  id: number; slug: string; category: string; readTime: string;
  title: string; excerpt: string; author: string; date: string;
  tags: string[]; content: string;
}> = {
  "recrutement-formateurs-ia-2026": {
    id: 1, slug: "recrutement-formateurs-ia-2026",
    category: "IA & Digital", readTime: "6 min",
    title: "Comment recruter un formateur IA en 2026 : guide complet",
    excerpt: "L'intelligence artificielle transforme les métiers à vitesse accélérée. Découvrez comment identifier, évaluer et recruter les meilleurs formateurs IA pour votre organisation.",
    author: "Marie Dupont", date: "15 mai 2026",
    tags: ["IA", "Recrutement", "Formation"],
    content: `L'intelligence artificielle est devenue un enjeu stratégique pour toutes les organisations. Former ses équipes à l'IA n'est plus une option — c'est une nécessité compétitive.

**Pourquoi recruter un formateur IA spécialisé ?**

Un formateur IA généraliste ne suffit plus. Les entreprises ont besoin d'experts capables d'adapter leur pédagogie au contexte métier spécifique : IA générative pour les équipes marketing, MLOps pour les data engineers, ou IA éthique pour les décideurs.

**Les critères essentiels de sélection**

Lors de l'évaluation d'un formateur IA, vérifiez : ses certifications (AWS ML Specialty, Google Cloud AI, TensorFlow Developer), son expérience pratique en entreprise, ses références clients dans votre secteur, et sa capacité à adapter le contenu à différents niveaux.

**Le processus de recrutement en 5 étapes**

1. Définissez précisément vos besoins : public cible, niveau, objectifs pédagogiques
2. Sourcez via des plateformes spécialisées comme Nexytal Trainers
3. Évaluez les profils sur dossier et certifications
4. Organisez un entretien de qualification pédagogique
5. Pilotez une session test avant de valider la mission

**Les erreurs à éviter**

Ne recrutez pas un formateur IA uniquement sur ses compétences techniques. La pédagogie est essentielle : un expert qui ne sait pas transmettre ses connaissances sera inefficace. Vérifiez toujours les avis clients et demandez des références.`,
  },
  "penuries-formateurs-cybersecurite": {
    id: 2, slug: "penuries-formateurs-cybersecurite",
    category: "Cybersécurité", readTime: "4 min",
    title: "Pénurie de formateurs cybersécurité : comment y faire face ?",
    excerpt: "La demande en formation cybersécurité explose tandis que l'offre de formateurs qualifiés reste insuffisante. Stratégies et solutions pour les DRH.",
    author: "Thomas Bernard", date: "10 mai 2026",
    tags: ["Cybersécurité", "RH", "Pénurie"],
    content: `La cybersécurité est en état de pénurie chronique de talents. Avec 3,5 millions de postes non pourvus dans le monde, la situation est critique — et les formateurs spécialisés sont encore plus rares.

**L'ampleur de la pénurie**

En France, on estime à 15 000 le nombre de professionnels cybersécurité manquants. Les formateurs certifiés CISSP, CEH ou ISO 27001 sont particulièrement recherchés et leurs TJM ont augmenté de 25% en deux ans.

**Stratégies pour les DRH**

Face à cette pénurie, plusieurs approches s'offrent aux responsables formation : anticiper les besoins 3 à 6 mois à l'avance, faire appel à des plateformes spécialisées avec un réseau pré-qualifié, accepter des profils en reconversion récente mais avec certifications récentes, et mixer présentiel et distanciel pour élargir le vivier.

**La solution Nexytal Trainers**

Notre réseau de formateurs cybersécurité compte plus de 150 experts certifiés disponibles en France. Notre algorithme de matching vous propose les profils les plus adaptés sous 48h.`,
  },
};

const RECENT_ARTICLES = [
  { slug: "recrutement-formateurs-ia-2026", title: "Comment recruter un formateur IA en 2026", date: "15 mai 2026" },
  { slug: "penuries-formateurs-cybersecurite", title: "Pénurie de formateurs cybersécurité", date: "10 mai 2026" },
  { slug: "digital-learning-tendances-2026", title: "Digital Learning 2026 : les 5 tendances", date: "5 mai 2026" },
];

export default function BlogArticle() {
  const params = useParams<{ slug: string }>();
  const article = ARTICLES[params.slug] || Object.values(ARTICLES)[0];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="py-16" style={{ background: "oklch(0.22 0.06 250)" }}>
        <div className="container">
          <div className="flex items-center gap-2 text-sm mb-6" style={{ color: "oklch(0.55 0.04 250)" }}>
            <Link href="/" className="hover:text-amber-400 transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-amber-400 transition-colors">Blog</Link>
            <span>/</span>
            <span style={{ color: "oklch(0.73 0.18 75)" }}>{article.category}</span>
          </div>
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-4"
              style={{ background: "oklch(0.73 0.18 75 / 0.2)", color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}
            >
              {article.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-black text-white mb-4"
              style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.02em" }}
            >
              {article.title}
            </h1>
            <p className="text-base mb-6" style={{ color: "oklch(0.72 0.03 250)" }}>{article.excerpt}</p>
            <div className="flex flex-wrap items-center gap-5 text-sm" style={{ color: "oklch(0.55 0.04 250)" }}>
              <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{article.author}</span>
              <span>{article.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{article.readTime} de lecture</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Article body */}
            <div className="lg:col-span-2">
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold mb-8 transition-colors"
                style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}
              >
                <ArrowLeft className="w-4 h-4" /> Retour au blog
              </Link>

              <div className="prose max-w-none">
                {article.content.split("\n\n").map((para, i) => {
                  if (para.startsWith("**") && para.endsWith("**")) {
                    return (
                      <h2 key={i} className="text-xl font-black mt-8 mb-4"
                        style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}
                      >
                        {para.replace(/\*\*/g, "")}
                      </h2>
                    );
                  }
                  if (para.includes("**")) {
                    const parts = para.split(/\*\*(.*?)\*\*/g);
                    return (
                      <p key={i} className="text-base leading-relaxed mb-4" style={{ color: "oklch(0.4 0.04 250)" }}>
                        {parts.map((part, j) =>
                          j % 2 === 1
                            ? <strong key={j} style={{ color: "oklch(0.22 0.06 250)" }}>{part}</strong>
                            : part
                        )}
                      </p>
                    );
                  }
                  if (para.match(/^\d\./m)) {
                    const items = para.split("\n").filter(Boolean);
                    return (
                      <ol key={i} className="list-decimal list-inside space-y-2 mb-4">
                        {items.map((item, j) => (
                          <li key={j} className="text-base" style={{ color: "oklch(0.4 0.04 250)" }}>
                            {item.replace(/^\d\. /, "")}
                          </li>
                        ))}
                      </ol>
                    );
                  }
                  return (
                    <p key={i} className="text-base leading-relaxed mb-4" style={{ color: "oklch(0.4 0.04 250)" }}>
                      {para}
                    </p>
                  );
                })}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-gray-100">
                {article.tags.map((tag) => (
                  <span key={tag} className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{ background: "oklch(0.94 0.01 250)", color: "oklch(0.35 0.05 250)", fontFamily: "'Outfit', sans-serif" }}
                  >
                    <Tag className="w-3 h-3" />{tag}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-10 p-8 rounded-2xl" style={{ background: "oklch(0.22 0.06 250)" }}>
                <h3 className="text-xl font-black text-white mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Trouvez votre formateur expert
                </h3>
                <p className="text-sm mb-5" style={{ color: "oklch(0.65 0.03 250)" }}>
                  Décrivez votre besoin en 2 minutes. Notre équipe vous propose des profils qualifiés sous 48h.
                </p>
                <Link href="/entreprises#demande" className="btn-amber">
                  Déposer ma demande <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="card-premium p-6">
                <h3 className="font-black text-base mb-4" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                  Articles récents
                </h3>
                <div className="space-y-4">
                  {RECENT_ARTICLES.filter(a => a.slug !== article.slug).map((a) => (
                    <Link key={a.slug} href={`/blog/${a.slug}`} className="flex gap-3 group">
                      <div className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center text-xs font-black"
                        style={{ background: "oklch(0.94 0.01 250)", color: "oklch(0.22 0.06 250)", fontFamily: "'Outfit', sans-serif" }}
                      >
                        {a.title.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-xs font-bold leading-snug transition-colors"
                          style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}
                        >
                          {a.title.slice(0, 55)}...
                        </p>
                        <p className="text-xs mt-0.5" style={{ color: "oklch(0.6 0.04 250)" }}>{a.date}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link href="/blog" className="flex items-center gap-1 text-xs font-bold mt-4 transition-colors"
                  style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}
                >
                  Voir tous les articles <ChevronRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="p-6 rounded-xl" style={{ background: "oklch(0.22 0.06 250)" }}>
                <h3 className="font-black text-base text-white mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Besoin d'un formateur ?
                </h3>
                <p className="text-xs mb-4" style={{ color: "oklch(0.65 0.03 250)" }}>
                  Décrivez votre besoin et recevez des profils qualifiés sous 48h.
                </p>
                <Link href="/entreprises#demande" className="btn-amber text-sm w-full justify-center">
                  Déposer ma demande
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
