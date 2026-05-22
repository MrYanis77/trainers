/* ============================================================
   NEXYTAL TRAINERS — Blog Premium
   Articles, catégories, sidebar, tags, recherche
   ============================================================ */

import { useState } from "react";
import { Link } from "wouter";
import { Search, Tag, ArrowRight, Clock, User, ChevronRight } from "lucide-react";

const CATEGORIES = ["Tous", "Recrutement", "Formation", "IA & Digital", "RH", "Cybersécurité", "Management"];

const ARTICLES = [
  {
    id: 1, slug: "recrutement-formateurs-ia-2026",
    category: "IA & Digital", readTime: "6 min",
    title: "Comment recruter un formateur IA en 2026 : guide complet",
    excerpt: "L'intelligence artificielle transforme les métiers à vitesse accélérée. Découvrez comment identifier, évaluer et recruter les meilleurs formateurs IA pour votre organisation.",
    author: "Marie Dupont", date: "15 mai 2026",
    tags: ["IA", "Recrutement", "Formation"],
    featured: true,
  },
  {
    id: 2, slug: "penuries-formateurs-cybersecurite",
    category: "Cybersécurité", readTime: "4 min",
    title: "Pénurie de formateurs cybersécurité : comment y faire face ?",
    excerpt: "La demande en formation cybersécurité explose tandis que l'offre de formateurs qualifiés reste insuffisante. Stratégies et solutions pour les DRH.",
    author: "Thomas Bernard", date: "10 mai 2026",
    tags: ["Cybersécurité", "RH", "Pénurie"],
    featured: false,
  },
  {
    id: 3, slug: "digital-learning-tendances-2026",
    category: "Formation", readTime: "5 min",
    title: "Digital Learning 2026 : les 5 tendances qui transforment la formation",
    excerpt: "Microlearning, IA générative, réalité augmentée, social learning... Les nouvelles modalités pédagogiques qui redéfinissent l'expérience apprenante.",
    author: "Sophie Martin", date: "5 mai 2026",
    tags: ["Digital Learning", "Innovation", "Pédagogie"],
    featured: false,
  },
  {
    id: 4, slug: "formateur-independant-statut-juridique",
    category: "RH", readTime: "7 min",
    title: "Formateur indépendant : quel statut juridique choisir en 2026 ?",
    excerpt: "Auto-entrepreneur, SASU, portage salarial... Comparatif complet des statuts pour les formateurs freelance avec avantages, inconvénients et fiscalité.",
    author: "Alexandre Moreau", date: "28 avril 2026",
    tags: ["Statut", "Juridique", "Freelance"],
    featured: false,
  },
  {
    id: 5, slug: "cloud-aws-azure-formation-comparatif",
    category: "Formation", readTime: "8 min",
    title: "Formation Cloud : AWS vs Azure vs GCP — quel parcours choisir ?",
    excerpt: "Guide comparatif des certifications cloud les plus demandées par les entreprises françaises. Recommandations selon votre profil et vos objectifs.",
    author: "Karim Benali", date: "20 avril 2026",
    tags: ["Cloud", "AWS", "Azure", "Certifications"],
    featured: false,
  },
  {
    id: 6, slug: "management-formation-soft-skills",
    category: "Management", readTime: "5 min",
    title: "Soft skills en 2026 : pourquoi la formation au management est indispensable",
    excerpt: "Dans un contexte de transformation digitale accélérée, les compétences managériales et relationnelles deviennent des avantages compétitifs décisifs.",
    author: "Nathalie Girard", date: "15 avril 2026",
    tags: ["Management", "Soft Skills", "Leadership"],
    featured: false,
  },
];

const POPULAR_TAGS = ["IA", "Cybersécurité", "Cloud", "Recrutement", "Formation", "RH", "Management", "DevOps", "Data", "Digital Learning"];

export default function Blog() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filtered = ARTICLES.filter((a) => {
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "Tous" || a.category === activeCategory;
    return matchSearch && matchCat;
  });

  const featured = ARTICLES.find((a) => a.featured);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="py-16" style={{ background: "oklch(0.22 0.06 250)" }}>
        <div className="container">
          <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>Blog</p>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Ressources & Insights
          </h1>
          <p className="text-base max-w-xl" style={{ color: "oklch(0.7 0.03 250)" }}>
            Actualités recrutement, formation, RH, IA et digital learning par nos experts.
          </p>
        </div>
      </div>

      <div className="container py-12">
        {/* Featured article */}
        {featured && activeCategory === "Tous" && !search && (
          <div className="card-premium p-8 mb-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="rounded-xl overflow-hidden aspect-video bg-gradient-to-br"
              style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 250), oklch(0.35 0.08 250))" }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-6xl font-black opacity-20 text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>IA</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: "oklch(0.73 0.18 75)", color: "oklch(0.15 0.05 250)", fontFamily: "'Outfit', sans-serif" }}>
                  À la une
                </span>
                <span className="text-xs font-semibold" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>{featured.category}</span>
              </div>
              <h2 className="text-2xl font-black mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                {featured.title}
              </h2>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "oklch(0.5 0.04 250)" }}>{featured.excerpt}</p>
              <div className="flex items-center gap-4 text-xs mb-5" style={{ color: "oklch(0.55 0.04 250)" }}>
                <span className="flex items-center gap-1"><User className="w-3 h-3" />{featured.author}</span>
                <span>{featured.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{featured.readTime}</span>
              </div>
              <Link href={`/blog/${featured.slug}`} className="btn-amber text-sm">
                Lire l'article <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Articles grid */}
          <div className="lg:col-span-2">
            {/* Search & categories */}
            <div className="mb-8">
              <div className="relative mb-5">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "oklch(0.6 0.04 250)" }} />
                <input type="text" placeholder="Rechercher un article..." value={search}
                  onChange={(e) => setSearch(e.target.value)} className="input-premium pl-10" />
              </div>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button key={cat} onClick={() => setActiveCategory(cat)}
                    className="px-4 py-1.5 rounded-full text-sm font-semibold transition-all"
                    style={{
                      background: activeCategory === cat ? "oklch(0.22 0.06 250)" : "oklch(0.94 0.01 250)",
                      color: activeCategory === cat ? "white" : "oklch(0.4 0.04 250)",
                      fontFamily: "'Outfit', sans-serif"
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles */}
            <div className="space-y-5">
              {filtered.filter((a) => !a.featured || search || activeCategory !== "Tous").map((article) => (
                <div key={article.id} className="card-premium p-6 flex gap-5">
                  <div className="w-24 h-24 rounded-xl flex-shrink-0 flex items-center justify-center font-black text-2xl"
                    style={{ background: "oklch(0.94 0.01 250)", color: "oklch(0.22 0.06 250)", fontFamily: "'Outfit', sans-serif" }}
                  >
                    {article.category.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>{article.category}</span>
                      <span className="text-xs" style={{ color: "oklch(0.6 0.04 250)" }}>· {article.readTime} de lecture</span>
                    </div>
                    <h3 className="font-black text-base mb-2 leading-snug" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                      {article.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-3 line-clamp-2" style={{ color: "oklch(0.5 0.04 250)" }}>{article.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs" style={{ color: "oklch(0.6 0.04 250)" }}>
                        <span>{article.author}</span>
                        <span>{article.date}</span>
                      </div>
                      <Link href={`/blog/${article.slug}`} className="text-xs font-bold flex items-center gap-1 transition-colors"
                        style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}
                      >
                        Lire <ChevronRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-gray-400">Aucun article trouvé pour cette recherche.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Tags */}
            <div className="card-premium p-6">
              <h3 className="font-black text-base mb-4" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                Tags populaires
              </h3>
              <div className="flex flex-wrap gap-2">
                {POPULAR_TAGS.map((tag) => (
                  <button key={tag} onClick={() => setSearch(tag)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                    style={{ background: "oklch(0.94 0.01 250)", color: "oklch(0.35 0.05 250)", fontFamily: "'Outfit', sans-serif" }}
                  >
                    <Tag className="w-3 h-3" />{tag}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA sidebar */}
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

            {/* Recent articles */}
            <div className="card-premium p-6">
              <h3 className="font-black text-base mb-4" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                Articles récents
              </h3>
              <div className="space-y-4">
                {ARTICLES.slice(0, 3).map((a) => (
                  <Link key={a.id} href={`/blog/${a.slug}`} className="flex gap-3 group">
                    <div className="w-12 h-12 rounded-lg flex-shrink-0 flex items-center justify-center text-xs font-black"
                      style={{ background: "oklch(0.94 0.01 250)", color: "oklch(0.22 0.06 250)", fontFamily: "'Outfit', sans-serif" }}
                    >
                      {a.category.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-bold leading-snug group-hover:text-amber-500 transition-colors"
                        style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}
                      >
                        {a.title.slice(0, 55)}...
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: "oklch(0.6 0.04 250)" }}>{a.date}</p>
                    </div>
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
