/* ============================================================
   NEXYTAL TRAINERS — Catalogue de Formateurs
   Moteur de recherche, filtres avancés, cartes profil premium
   ============================================================ */

import { useState, useMemo } from "react";
import { Link } from "wouter";
import {
  Search, Filter, Star, MapPin, Clock, Award, ChevronDown,
  X, ArrowRight, Briefcase, CheckCircle2, SlidersHorizontal,
  Grid3X3, List, Euro
} from "lucide-react";

const TRAINERS = [
  {
    id: 1, name: "Alexandre Moreau", title: "Expert IA & Machine Learning",
    expertise: ["IA", "Machine Learning", "Python", "LLM"],
    region: "Paris", availability: "available", tjm: "850",
    experience: 12, rating: 4.9, reviews: 47,
    certifications: ["AWS ML Specialty", "Google Cloud AI"],
    modalities: ["présentiel", "distanciel"],
    avatar: "AM", bio: "Expert en intelligence artificielle avec 12 ans d'expérience en entreprise. Formateur certifié AWS et Google Cloud.",
  },
  {
    id: 2, name: "Isabelle Fontaine", title: "Formatrice Cybersécurité",
    expertise: ["Cybersécurité", "CISSP", "ISO 27001", "Pentest"],
    region: "Lyon", availability: "available", tjm: "920",
    experience: 15, rating: 5.0, reviews: 63,
    certifications: ["CISSP", "CEH", "ISO 27001 Lead Auditor"],
    modalities: ["présentiel", "distanciel"],
    avatar: "IF", bio: "Ancienne RSSI, formatrice cybersécurité certifiée CISSP. Spécialiste en audit de sécurité et conformité.",
  },
  {
    id: 3, name: "Karim Benali", title: "Formateur Cloud & DevOps",
    expertise: ["AWS", "Azure", "Kubernetes", "Terraform"],
    region: "Paris", availability: "soon", tjm: "780",
    experience: 9, rating: 4.8, reviews: 38,
    certifications: ["AWS Solutions Architect", "CKA", "Azure Expert"],
    modalities: ["distanciel"],
    avatar: "KB", bio: "Architecte cloud certifié multi-cloud. Expert DevOps et infrastructure as code.",
  },
  {
    id: 4, name: "Sophie Leclerc", title: "Formatrice Data Science",
    expertise: ["Data Science", "Power BI", "Python", "SQL"],
    region: "Bordeaux", availability: "available", tjm: "720",
    experience: 8, rating: 4.7, reviews: 29,
    certifications: ["Microsoft Power BI", "Databricks Associate"],
    modalities: ["présentiel", "distanciel"],
    avatar: "SL", bio: "Data scientist et formatrice passionnée. Spécialiste en visualisation de données et analytics.",
  },
  {
    id: 5, name: "Marc Durand", title: "Formateur Développement Web",
    expertise: ["React", "Node.js", "TypeScript", "Docker"],
    region: "Toulouse", availability: "available", tjm: "650",
    experience: 10, rating: 4.9, reviews: 55,
    certifications: ["Google Web Fundamentals", "Meta Frontend"],
    modalities: ["présentiel", "distanciel"],
    avatar: "MD", bio: "Développeur full-stack et formateur certifié. Expert React, Node.js et architectures modernes.",
  },
  {
    id: 6, name: "Nathalie Girard", title: "Formatrice RH & Management",
    expertise: ["Management", "Leadership", "GPEC", "Soft Skills"],
    region: "Lille", availability: "available", tjm: "580",
    experience: 18, rating: 4.8, reviews: 72,
    certifications: ["Coach ICF", "Certification Disc"],
    modalities: ["présentiel"],
    avatar: "NG", bio: "Coach certifiée ICF et formatrice en management. 18 ans d'expérience en développement des compétences.",
  },
];

const REGIONS = ["Toutes les régions", "Paris", "Lyon", "Marseille", "Lille", "Bordeaux", "Toulouse", "Nantes", "Strasbourg"];
const EXPERTISES_FILTER = ["Toutes", "IA", "Cybersécurité", "Cloud", "DevOps", "Data Science", "Développement Web", "RH", "Management", "Bureautique"];
const AVAILABILITIES = ["Toutes", "Disponible maintenant", "Disponible bientôt", "Indisponible"];
const MODALITIES = ["Toutes", "Présentiel", "Distanciel", "Hybride"];

function TrainerCard({ trainer, view }: { trainer: typeof TRAINERS[0]; view: "grid" | "list" }) {
  const availabilityColor = trainer.availability === "available" ? "available" : trainer.availability === "soon" ? "soon" : "unavailable";
  const availabilityLabel = trainer.availability === "available" ? "Disponible" : trainer.availability === "soon" ? "Bientôt dispo" : "Indisponible";

  if (view === "list") {
    return (
      <div className="card-premium p-6 flex items-center gap-6">
        <div className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 font-black text-xl text-white"
          style={{ background: "oklch(0.22 0.06 250)", fontFamily: "'Outfit', sans-serif" }}
        >
          {trainer.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h3 className="font-black text-lg mb-0.5" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                {trainer.name}
              </h3>
              <p className="text-sm font-medium mb-2" style={{ color: "oklch(0.5 0.04 250)" }}>{trainer.title}</p>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {trainer.expertise.slice(0, 4).map((e) => (
                  <span key={e} className="skill-badge">{e}</span>
                ))}
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-2xl font-black mb-1" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                {trainer.tjm}€ <span className="text-sm font-normal text-gray-400">/jour</span>
              </div>
              <div className="flex items-center gap-1 justify-end mb-2">
                <span className={`availability-dot ${availabilityColor}`} />
                <span className="text-xs font-semibold" style={{ fontFamily: "'Outfit', sans-serif" }}>{availabilityLabel}</span>
              </div>
              <Link href={`/formateurs/${trainer.id}`} className="btn-amber text-sm px-5 py-2">
                Voir le profil
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs" style={{ color: "oklch(0.55 0.04 250)" }}>
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{trainer.region}</span>
            <span className="flex items-center gap-1"><Star className="w-3 h-3 star-filled" />{trainer.rating} ({trainer.reviews} avis)</span>
            <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{trainer.experience} ans</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card-premium p-6 flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-14 h-14 rounded-xl flex items-center justify-center font-black text-lg text-white"
          style={{ background: "oklch(0.22 0.06 250)", fontFamily: "'Outfit', sans-serif" }}
        >
          {trainer.avatar}
        </div>
        <div className="flex items-center gap-1.5">
          <span className={`availability-dot ${availabilityColor}`} />
          <span className="text-xs font-semibold" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.5 0.04 250)" }}>
            {availabilityLabel}
          </span>
        </div>
      </div>

      {/* Info */}
      <h3 className="font-black text-base mb-0.5" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
        {trainer.name}
      </h3>
      <p className="text-sm font-medium mb-3" style={{ color: "oklch(0.5 0.04 250)" }}>{trainer.title}</p>

      {/* Meta */}
      <div className="flex items-center gap-3 text-xs mb-4" style={{ color: "oklch(0.55 0.04 250)" }}>
        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{trainer.region}</span>
        <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{trainer.experience} ans</span>
        <span className="flex items-center gap-1"><Star className="w-3 h-3 star-filled" />{trainer.rating}</span>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {trainer.expertise.slice(0, 3).map((e) => (
          <span key={e} className="skill-badge">{e}</span>
        ))}
        {trainer.expertise.length > 3 && (
          <span className="skill-badge">+{trainer.expertise.length - 3}</span>
        )}
      </div>

      {/* Certifications */}
      <div className="flex flex-wrap gap-1 mb-4">
        {trainer.certifications.slice(0, 2).map((cert) => (
          <span key={cert} className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded"
            style={{ background: "oklch(0.73 0.18 75 / 0.1)", color: "oklch(0.55 0.12 75)", fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}
          >
            <Award className="w-3 h-3" />{cert}
          </span>
        ))}
      </div>

      {/* Modalities */}
      <div className="flex gap-1.5 mb-5">
        {trainer.modalities.map((m) => (
          <span key={m} className="text-xs px-2 py-0.5 rounded font-semibold capitalize"
            style={{ background: "oklch(0.94 0.01 250)", color: "oklch(0.35 0.05 250)", fontFamily: "'Outfit', sans-serif" }}
          >
            {m}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
        <div>
          <span className="text-xl font-black" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
            {trainer.tjm}€
          </span>
          <span className="text-xs text-gray-400 ml-1">/jour</span>
        </div>
        <Link href={`/formateurs/${trainer.id}`} className="btn-amber text-sm px-4 py-2">
          Voir le profil <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

export default function Catalogue() {
  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("Toutes les régions");
  const [selectedExpertise, setSelectedExpertise] = useState("Toutes");
  const [selectedAvailability, setSelectedAvailability] = useState("Toutes");
  const [selectedModality, setSelectedModality] = useState("Toutes");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("rating");

  const filtered = useMemo(() => {
    return TRAINERS.filter((t) => {
      const matchSearch = !search || t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.expertise.some((e) => e.toLowerCase().includes(search.toLowerCase())) ||
        t.title.toLowerCase().includes(search.toLowerCase());
      const matchRegion = selectedRegion === "Toutes les régions" || t.region === selectedRegion;
      const matchExpertise = selectedExpertise === "Toutes" || t.expertise.some((e) => e.toLowerCase().includes(selectedExpertise.toLowerCase()));
      const matchAvailability = selectedAvailability === "Toutes" ||
        (selectedAvailability === "Disponible maintenant" && t.availability === "available") ||
        (selectedAvailability === "Disponible bientôt" && t.availability === "soon");
      const matchModality = selectedModality === "Toutes" ||
        t.modalities.some((m) => m.toLowerCase() === selectedModality.toLowerCase());
      return matchSearch && matchRegion && matchExpertise && matchAvailability && matchModality;
    }).sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "experience") return b.experience - a.experience;
      if (sortBy === "tjm_asc") return parseInt(a.tjm) - parseInt(b.tjm);
      if (sortBy === "tjm_desc") return parseInt(b.tjm) - parseInt(a.tjm);
      return 0;
    });
  }, [search, selectedRegion, selectedExpertise, selectedAvailability, selectedModality, sortBy]);

  return (
    <div className="min-h-screen">
      {/* Page header */}
      <div className="py-16" style={{ background: "oklch(0.22 0.06 250)" }}>
        <div className="container">
          <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>
            Catalogue
          </p>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Nos Formateurs Experts
          </h1>
          <p className="text-base max-w-xl" style={{ color: "oklch(0.7 0.03 250)" }}>
            Plus de 1200 formateurs certifiés disponibles en France. Trouvez le profil idéal pour votre projet de formation.
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="sticky top-16 lg:top-20 z-30 bg-white border-b border-gray-100 shadow-sm">
        <div className="container py-4">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5" style={{ color: "oklch(0.6 0.04 250)" }} />
              <input
                type="text"
                placeholder="Rechercher par compétence, nom, expertise..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-premium pl-10"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>

            {/* Region select */}
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "oklch(0.6 0.04 250)" }} />
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="input-premium pl-9 pr-8 appearance-none min-w-[180px]"
              >
                {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-gray-400" />
            </div>

            {/* Filters toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 font-semibold text-sm transition-all"
              style={{
                borderColor: showFilters ? "oklch(0.22 0.06 250)" : "oklch(0.88 0.01 250)",
                background: showFilters ? "oklch(0.22 0.06 250)" : "white",
                color: showFilters ? "white" : "oklch(0.22 0.06 250)",
                fontFamily: "'Outfit', sans-serif"
              }}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtres {showFilters ? <X className="w-3.5 h-3.5" /> : null}
            </button>

            {/* View toggle */}
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              <button onClick={() => setView("grid")}
                className="p-2.5 transition-colors"
                style={{ background: view === "grid" ? "oklch(0.22 0.06 250)" : "white" }}
              >
                <Grid3X3 className="w-4 h-4" style={{ color: view === "grid" ? "white" : "oklch(0.5 0.04 250)" }} />
              </button>
              <button onClick={() => setView("list")}
                className="p-2.5 transition-colors"
                style={{ background: view === "list" ? "oklch(0.22 0.06 250)" : "white" }}
              >
                <List className="w-4 h-4" style={{ color: view === "list" ? "white" : "oklch(0.5 0.04 250)" }} />
              </button>
            </div>
          </div>

          {/* Extended filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider mb-2 block" style={{ color: "oklch(0.5 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
                  Expertise
                </label>
                <div className="relative">
                  <select value={selectedExpertise} onChange={(e) => setSelectedExpertise(e.target.value)} className="input-premium pr-8 appearance-none text-sm">
                    {EXPERTISES_FILTER.map((e) => <option key={e} value={e}>{e}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-gray-400" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider mb-2 block" style={{ color: "oklch(0.5 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
                  Disponibilité
                </label>
                <div className="relative">
                  <select value={selectedAvailability} onChange={(e) => setSelectedAvailability(e.target.value)} className="input-premium pr-8 appearance-none text-sm">
                    {AVAILABILITIES.map((a) => <option key={a} value={a}>{a}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-gray-400" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider mb-2 block" style={{ color: "oklch(0.5 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
                  Modalité
                </label>
                <div className="relative">
                  <select value={selectedModality} onChange={(e) => setSelectedModality(e.target.value)} className="input-premium pr-8 appearance-none text-sm">
                    {MODALITIES.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-gray-400" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider mb-2 block" style={{ color: "oklch(0.5 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
                  Trier par
                </label>
                <div className="relative">
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input-premium pr-8 appearance-none text-sm">
                    <option value="rating">Mieux notés</option>
                    <option value="experience">Plus expérimentés</option>
                    <option value="tjm_asc">TJM croissant</option>
                    <option value="tjm_desc">TJM décroissant</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-gray-400" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="container py-10">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm font-semibold" style={{ color: "oklch(0.5 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>
            <span className="font-black text-lg" style={{ color: "oklch(0.22 0.06 250)" }}>{filtered.length}</span> formateur{filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}
          </p>
          {(search || selectedRegion !== "Toutes les régions" || selectedExpertise !== "Toutes") && (
            <button
              onClick={() => { setSearch(""); setSelectedRegion("Toutes les régions"); setSelectedExpertise("Toutes"); setSelectedAvailability("Toutes"); setSelectedModality("Toutes"); }}
              className="text-sm font-semibold flex items-center gap-1.5 transition-colors"
              style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}
            >
              <X className="w-3.5 h-3.5" /> Réinitialiser les filtres
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-20" style={{ color: "oklch(0.22 0.06 250)" }} />
            <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
              Aucun formateur trouvé
            </h3>
            <p className="text-sm text-gray-500 mb-6">Essayez de modifier vos critères de recherche.</p>
            <button onClick={() => { setSearch(""); setSelectedRegion("Toutes les régions"); setSelectedExpertise("Toutes"); }} className="btn-amber">
              Réinitialiser
            </button>
          </div>
        ) : (
          <div className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
            {filtered.map((trainer) => (
              <TrainerCard key={trainer.id} trainer={trainer} view={view} />
            ))}
          </div>
        )}

        {/* Load more */}
        {filtered.length > 0 && (
          <div className="text-center mt-12">
            <p className="text-sm text-gray-500 mb-4">Affichage de {filtered.length} formateurs sur 1200+</p>
            <button className="btn-navy-outline">
              Charger plus de profils <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
