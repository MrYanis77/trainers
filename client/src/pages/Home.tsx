/* ============================================================
   NEXYTAL TRAINERS — Homepage
   Sections: Hero · KPIs · Expertises · Process · Clients ·
             Témoignages · IA Matching · SEO France · CTA final
   Design: Élégance Architecturale — Bleu nuit / Orange / Blanc
   ============================================================ */

import { useRef, useState, useEffect } from "react";
import { Link } from "wouter";
import {
  ArrowRight, Brain, Shield, Cloud, Code2, BarChart3, Briefcase,
  Users, Globe, CheckCircle2, Star, Quote, MapPin, Zap,
  TrendingUp, Clock, Award, Search, Filter, ChevronRight,
  Play, Building2, GraduationCap, Sparkles
} from "lucide-react";
import { useScrollReveal, useCounter } from "@/hooks/useScrollReveal";

/* ── KPI Counter Component ── */
function KpiCounter({ target, suffix = "", label, icon: Icon }: {
  target: number; suffix?: string; label: string; icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}) {
  const { ref, visible } = useScrollReveal(0.3);
  const count = useCounter(target, 2000, visible);
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="text-center">
      <div className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center"
        style={{ background: "oklch(0.73 0.18 75 / 0.15)" }}>
        <Icon className="w-6 h-6" style={{ color: "oklch(0.73 0.18 75)" }} />
      </div>
      <div className="text-4xl font-black mb-1" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.73 0.18 75)" }}>
        {count}{suffix}
      </div>
      <div className="text-sm font-medium" style={{ color: "oklch(0.65 0.03 250)" }}>{label}</div>
    </div>
  );
}

/* ── Expertise Card ── */
function ExpertiseCard({ icon: Icon, title, desc, href, delay }: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>; title: string; desc: string; href: string; delay: number;
}) {
  const { ref, visible } = useScrollReveal(0.1);
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="card-premium p-6 group"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s cubic-bezier(0.23,1,0.32,1) ${delay}ms`
      }}
    >
      <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center transition-colors"
        style={{ background: "oklch(0.94 0.01 250)" }}
      >
        <Icon className="w-6 h-6 transition-colors" style={{ color: "oklch(0.22 0.06 250)" }} />
      </div>
      <h3 className="text-base font-bold mb-2" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
        {title}
      </h3>
      <p className="text-sm leading-relaxed mb-4" style={{ color: "oklch(0.5 0.04 250)" }}>{desc}</p>
      <Link href={href} className="text-sm font-bold flex items-center gap-1.5 transition-colors"
        style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}
      >
        Voir les formateurs <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}

/* ── Testimonial Card ── */
function TestimonialCard({ name, role, company, text, rating, delay }: {
  name: string; role: string; company: string; text: string; rating: number; delay: number;
}) {
  const { ref, visible } = useScrollReveal(0.1);
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="card-premium p-7"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s cubic-bezier(0.23,1,0.32,1) ${delay}ms`
      }}
    >
      <Quote className="w-8 h-8 mb-4 opacity-20" style={{ color: "oklch(0.22 0.06 250)" }} />
      <p className="text-sm leading-relaxed mb-5" style={{ color: "oklch(0.4 0.04 250)" }}>{text}</p>
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-current star-filled" />
        ))}
      </div>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white"
          style={{ background: "oklch(0.22 0.06 250)", fontFamily: "'Outfit', sans-serif" }}
        >
          {name.charAt(0)}
        </div>
        <div>
          <div className="text-sm font-bold" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
            {name}
          </div>
          <div className="text-xs" style={{ color: "oklch(0.55 0.04 250)" }}>{role} · {company}</div>
        </div>
      </div>
    </div>
  );
}

/* ── Step Card ── */
function StepCard({ number, title, desc, delay }: {
  number: string; title: string; desc: string; delay: number;
}) {
  const { ref, visible } = useScrollReveal(0.1);
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="relative"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s cubic-bezier(0.23,1,0.32,1) ${delay}ms`
      }}
    >
      <div className="text-7xl font-black absolute -top-4 -left-2 select-none pointer-events-none"
        style={{ color: "oklch(0.73 0.18 75 / 0.12)", fontFamily: "'Outfit', sans-serif" }}
      >
        {number}
      </div>
      <div className="relative z-10 pt-8">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 font-black text-sm text-white"
          style={{ background: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}
        >
          {number}
        </div>
        <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
          {title}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "oklch(0.5 0.04 250)" }}>{desc}</p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   HOMEPAGE MAIN COMPONENT
   ══════════════════════════════════════════════════════════ */
export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const expertises = [
    { icon: Brain, title: "Intelligence Artificielle", desc: "Formateurs experts en IA, Machine Learning, LLM et automatisation intelligente.", href: "/expertises/ia", delay: 0 },
    { icon: Shield, title: "Cybersécurité", desc: "Experts certifiés CISSP, CEH, ISO 27001 pour sécuriser vos équipes.", href: "/expertises/cybersecurite", delay: 60 },
    { icon: Cloud, title: "Cloud & DevOps", desc: "Formateurs AWS, Azure, GCP, Docker, Kubernetes et CI/CD.", href: "/expertises/cloud", delay: 120 },
    { icon: Code2, title: "Développement Web", desc: "React, Node.js, Python, Java et architectures modernes.", href: "/expertises/dev-web", delay: 180 },
    { icon: BarChart3, title: "Data & Analytics", desc: "Data Science, Power BI, Tableau, Python analytics et BI.", href: "/expertises/data", delay: 240 },
    { icon: Briefcase, title: "RH & Management", desc: "Leadership, conduite du changement, GPEC et soft skills.", href: "/expertises/rh", delay: 300 },
    { icon: Users, title: "Bureautique & Digital", desc: "Office 365, Google Workspace, outils collaboratifs.", href: "/expertises/bureautique", delay: 360 },
    { icon: GraduationCap, title: "Pédagogie & Formation", desc: "Ingénierie pédagogique, e-learning et blended learning.", href: "/expertises/pedagogie", delay: 420 },
  ];

  const testimonials = [
    {
      name: "Marie Dupont", role: "DRH", company: "Groupe Nexans",
      text: "Nexytal Trainers nous a mis en relation avec un formateur IA exceptionnel en moins de 48h. La qualité du sourcing est remarquable et le suivi post-mission irréprochable.",
      rating: 5, delay: 0
    },
    {
      name: "Thomas Bernard", role: "Directeur Formation", company: "Orange Business",
      text: "Nous faisons appel à Nexytal Trainers pour tous nos besoins en formateurs cybersécurité. Leur réseau de consultants certifiés est unique sur le marché français.",
      rating: 5, delay: 80
    },
    {
      name: "Sophie Martin", role: "Responsable RH", company: "Capgemini",
      text: "La plateforme est intuitive et le matching IA nous propose des profils parfaitement adaptés à nos besoins. Un gain de temps considérable pour nos équipes.",
      rating: 5, delay: 160
    },
  ];

  const clients = [
    "Orange", "Capgemini", "Sopra Steria", "Thales", "Airbus", "BNP Paribas", "SNCF", "Bouygues"
  ];

  const villes = [
    { name: "Paris", count: "320+" }, { name: "Lyon", count: "180+" },
    { name: "Marseille", count: "120+" }, { name: "Lille", count: "95+" },
    { name: "Bordeaux", count: "85+" }, { name: "Toulouse", count: "110+" },
    { name: "Nantes", count: "90+" }, { name: "Strasbourg", count: "75+" },
  ];

  return (
    <div className="min-h-screen">
      {/* ── HERO SECTION ── */}
      <section
        ref={heroRef}
        className="relative min-h-[90vh] flex items-center overflow-hidden"
        style={{ background: "oklch(0.22 0.06 250)" }}
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663455782975/gdGMohVuzCuwXHKsPCGgxC/nt-hero-bg-4iidc5XsafifpsVEDD9JsH.webp"
            alt=""
            className="w-full h-full object-cover"
            style={{ opacity: 0.35 }}
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 250 / 0.9) 0%, oklch(0.16 0.05 250 / 0.7) 100%)" }} />
        </div>

        {/* Dot pattern overlay */}
        <div className="absolute inset-0 bg-dot-pattern opacity-30" />

        <div className="container relative z-10 py-24">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{ background: "oklch(0.73 0.18 75 / 0.15)", border: "1px solid oklch(0.73 0.18 75 / 0.3)" }}
            >
              <Sparkles className="w-4 h-4" style={{ color: "oklch(0.73 0.18 75)" }} />
              <span className="text-sm font-semibold" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>
                Plateforme #1 du recrutement de formateurs en France
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.03em" }}
            >
              Trouvez le{" "}
              <span style={{ color: "oklch(0.73 0.18 75)" }}>formateur expert</span>
              {" "}qu'il vous faut
            </h1>

            <p className="text-lg md:text-xl mb-10 leading-relaxed max-w-2xl"
              style={{ color: "oklch(0.78 0.03 250)", fontFamily: "'Nunito Sans', sans-serif" }}
            >
              Nexytal Trainers connecte les entreprises avec les meilleurs formateurs indépendants en France.
              IT, IA, cybersécurité, management — des profils vérifiés, disponibles rapidement.
            </p>

            {/* Search bar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: "oklch(0.6 0.04 250)" }} />
                <input
                  type="text"
                  placeholder="Rechercher : IA, cybersécurité, cloud..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl text-base outline-none"
                  style={{
                    background: "white",
                    color: "oklch(0.22 0.06 250)",
                    fontFamily: "'Nunito Sans', sans-serif",
                    boxShadow: "0 4px 20px oklch(0 0 0 / 0.2)"
                  }}
                />
              </div>
              <Link href={`/catalogue${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ""}`}
                className="btn-amber px-8 py-4 text-base rounded-xl whitespace-nowrap"
              >
                Rechercher <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Quick links */}
            <div className="flex flex-wrap gap-2">
              {["Formateur IA", "Cybersécurité", "Cloud AWS", "DevOps", "Data Science", "Management"].map((tag) => (
                <Link key={tag} href={`/catalogue?q=${encodeURIComponent(tag)}`}
                  className="px-3 py-1.5 rounded-full text-sm font-medium transition-all"
                  style={{
                    background: "oklch(0.28 0.06 250)",
                    color: "oklch(0.85 0.02 250)",
                    border: "1px solid oklch(0.35 0.06 250)",
                    fontFamily: "'Outfit', sans-serif"
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = "oklch(0.73 0.18 75)";
                    e.currentTarget.style.color = "oklch(0.15 0.05 250)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = "oklch(0.28 0.06 250)";
                    e.currentTarget.style.color = "oklch(0.85 0.02 250)";
                  }}
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <div className="w-px h-12 bg-white/40" />
          <span className="text-xs text-white/60 tracking-widest uppercase" style={{ fontFamily: "'Outfit', sans-serif" }}>Découvrir</span>
        </div>
      </section>

      {/* ── KPI SECTION ── */}
      <section className="py-16 border-b border-gray-100">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <KpiCounter target={1200} suffix="+" label="Formateurs certifiés" icon={Users} />
            <KpiCounter target={98} suffix="%" label="Taux de satisfaction" icon={Star} />
            <KpiCounter target={48} suffix="h" label="Délai de mise en relation" icon={Clock} />
            <KpiCounter target={500} suffix="+" label="Entreprises clientes" icon={Building2} />
          </div>
        </div>
      </section>

      {/* ── EXPERTISES SECTION ── */}
      <section className="py-20 bg-gray-50/50">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>
                Nos Domaines d'Expertise
              </p>
              <h2 className="section-title text-3xl md:text-4xl font-black" style={{ color: "oklch(0.22 0.06 250)" }}>
                Des formateurs experts<br />dans tous les domaines
              </h2>
            </div>
            <Link href="/catalogue" className="btn-navy-outline text-sm whitespace-nowrap">
              Voir le catalogue complet <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {expertises.map((exp) => (
              <ExpertiseCard key={exp.title} {...exp} />
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-14">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>
              Notre Processus
            </p>
            <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
              Trouvez votre formateur en 4 étapes
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: "oklch(0.5 0.04 250)" }}>
              Un processus simple et efficace pour vous connecter avec les meilleurs formateurs disponibles.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <StepCard number="01" title="Décrivez votre besoin" desc="Remplissez notre formulaire intelligent en quelques minutes. Domaine, niveau, dates, modalités." delay={0} />
            <StepCard number="02" title="Matching IA instantané" desc="Notre algorithme analyse 1200+ profils et sélectionne les formateurs les plus adaptés à votre contexte." delay={80} />
            <StepCard number="03" title="Sélectionnez votre profil" desc="Consultez les profils détaillés, avis clients, certifications et disponibilités. Échangez directement." delay={160} />
            <StepCard number="04" title="Mission lancée" desc="Contrat signé, mission planifiée. Nous assurons le suivi qualité tout au long de l'intervention." delay={240} />
          </div>
        </div>
      </section>

      {/* ── CLIENTS SECTION ── */}
      <section className="py-16" style={{ background: "oklch(0.22 0.06 250)" }}>
        <div className="container">
          <p className="text-center text-sm font-semibold uppercase tracking-widest mb-10"
            style={{ color: "oklch(0.55 0.04 250)", fontFamily: "'Outfit', sans-serif" }}
          >
            Ils nous font confiance
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {clients.map((client) => (
              <div key={client}
                className="px-6 py-3 rounded-lg font-black text-lg transition-colors"
                style={{
                  color: "oklch(0.45 0.04 250)",
                  fontFamily: "'Outfit', sans-serif",
                  letterSpacing: "-0.02em"
                }}
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 bg-gray-50/50">
        <div className="container">
          <div className="text-center mb-14">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>
              Témoignages
            </p>
            <h2 className="text-3xl md:text-4xl font-black" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
              Ce que disent nos clients
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── AI MATCHING SECTION ── */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>
                Intelligence Artificielle
              </p>
              <h2 className="section-title text-3xl md:text-4xl font-black mb-6" style={{ color: "oklch(0.22 0.06 250)" }}>
                Matching IA intelligent entre entreprises et formateurs
              </h2>
              <p className="text-base leading-relaxed mb-8" style={{ color: "oklch(0.5 0.04 250)" }}>
                Notre moteur IA analyse en temps réel les compétences, certifications, disponibilités et retours clients
                pour vous proposer les profils les plus pertinents. Scoring automatique, recommandations personnalisées
                et préqualification intelligente.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Matching automatique entreprise/formateur",
                  "Scoring et classement des candidats",
                  "Recommandations intelligentes basées sur l'historique",
                  "Chatbot RH disponible 24h/24",
                  "Génération automatique de synthèse profil",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: "oklch(0.73 0.18 75)" }} />
                    <span className="text-sm" style={{ color: "oklch(0.4 0.04 250)" }}>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/entreprises" className="btn-amber">
                Découvrir notre technologie <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663455782975/gdGMohVuzCuwXHKsPCGgxC/nt-training-session-fZMQZeVCcddDftgAxErbBJ.webp"
                alt="Matching IA Nexytal Trainers"
                className="rounded-2xl w-full shadow-2xl"
                style={{ boxShadow: "0 24px 80px oklch(0.22 0.06 250 / 0.2)" }}
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "oklch(0.73 0.18 75 / 0.15)" }}>
                    <Zap className="w-5 h-5" style={{ color: "oklch(0.73 0.18 75)" }} />
                  </div>
                  <div>
                    <div className="text-sm font-black" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                      Matching en &lt; 2 min
                    </div>
                    <div className="text-xs" style={{ color: "oklch(0.55 0.04 250)" }}>Profils qualifiés instantanément</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SEO FRANCE — VILLES ── */}
      <section className="py-20" style={{ background: "oklch(0.97 0.005 250)" }}>
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>
              Présence Nationale
            </p>
            <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
              Recrutement de formateurs partout en France
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: "oklch(0.5 0.04 250)" }}>
              Notre réseau couvre l'ensemble du territoire français avec des formateurs disponibles en présentiel et à distance.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {villes.map(({ name, count }) => (
              <Link key={name} href={`/villes/${name.toLowerCase()}`}
                className="card-premium p-5 text-center group"
              >
                <MapPin className="w-5 h-5 mx-auto mb-2 transition-colors" style={{ color: "oklch(0.73 0.18 75)" }} />
                <div className="font-black text-base mb-0.5" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                  {name}
                </div>
                <div className="text-xs font-semibold" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>
                  {count} formateurs
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663455782975/gdGMohVuzCuwXHKsPCGgxC/nt-cta-bg-Qu35ssZG9UHovkCq8SfYLZ.webp"
            alt=""
            className="w-full h-full object-cover"
            style={{ opacity: 0.9 }}
          />
          <div className="absolute inset-0" style={{ background: "oklch(0.16 0.05 250 / 0.85)" }} />
        </div>
        <div className="container relative z-10 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{ background: "oklch(0.73 0.18 75 / 0.15)", border: "1px solid oklch(0.73 0.18 75 / 0.3)" }}
            >
              <TrendingUp className="w-4 h-4" style={{ color: "oklch(0.73 0.18 75)" }} />
              <span className="text-sm font-semibold" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>
                +500 entreprises nous font déjà confiance
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6"
              style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.03em" }}
            >
              Prêt à trouver votre formateur idéal ?
            </h2>
            <p className="text-lg mb-10" style={{ color: "oklch(0.75 0.03 250)" }}>
              Décrivez votre besoin en 2 minutes. Notre équipe vous propose des profils qualifiés sous 48h.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/entreprises#demande" className="btn-amber px-8 py-4 text-base rounded-xl">
                Déposer ma demande <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/catalogue" className="btn-white-outline px-8 py-4 text-base rounded-xl">
                Parcourir le catalogue
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
