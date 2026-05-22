/* ============================================================
   NEXYTAL TRAINERS — Page Expertise SEO
   Template pour chaque domaine d'expertise (IA, Cyber, Cloud...)
   ============================================================ */

import { Link, useParams } from "wouter";
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, MapPin, Star, Award, Users } from "lucide-react";
import { useState } from "react";

const EXPERTISES_DATA: Record<string, {
  title: string; subtitle: string; description: string;
  skills: string[]; certifications: string[]; faq: { q: string; a: string }[];
  trainerCount: number; avgRating: number;
}> = {
  ia: {
    title: "Formateur IA", subtitle: "Intelligence Artificielle & Machine Learning",
    description: "Trouvez le meilleur formateur en intelligence artificielle pour votre entreprise. Nos experts certifiés couvrent le Machine Learning, le Deep Learning, les LLM, l'IA générative et l'automatisation intelligente.",
    skills: ["Machine Learning", "Deep Learning", "NLP", "LLM & ChatGPT", "Computer Vision", "MLOps", "Python IA", "TensorFlow", "PyTorch", "IA Générative"],
    certifications: ["AWS ML Specialty", "Google Cloud AI", "Microsoft Azure AI", "TensorFlow Developer", "Databricks ML"],
    faq: [
      { q: "Quel niveau de formation IA proposez-vous ?", a: "Nos formateurs couvrent tous les niveaux : initiation, perfectionnement et expertise. Chaque parcours est adapté au profil des participants." },
      { q: "Combien coûte une formation IA ?", a: "Le TJM de nos formateurs IA varie entre 750€ et 1400€ selon l'expertise et les certifications. Nous vous proposons des devis personnalisés." },
      { q: "La formation peut-elle être finançable OPCO ?", a: "Oui, nos formations sont éligibles aux financements OPCO, CPF et plan de développement des compétences." },
    ],
    trainerCount: 145, avgRating: 4.9,
  },
  cybersecurite: {
    title: "Formateur Cybersécurité", subtitle: "Sécurité Informatique & Conformité",
    description: "Recrutez des formateurs cybersécurité certifiés CISSP, CEH, ISO 27001 pour sécuriser vos équipes et renforcer votre posture de sécurité.",
    skills: ["Pentest", "CISSP", "ISO 27001", "RGPD", "SOC", "Forensic", "Ethical Hacking", "Zero Trust", "Cloud Security", "Incident Response"],
    certifications: ["CISSP", "CEH", "CISM", "ISO 27001 Lead Auditor", "OSCP", "CompTIA Security+"],
    faq: [
      { q: "Proposez-vous des formations sur les nouvelles menaces ?", a: "Oui, nos formateurs sont constamment mis à jour sur les dernières menaces : ransomware, phishing avancé, attaques IA, etc." },
      { q: "Pouvez-vous former des équipes non techniques ?", a: "Absolument. Nous proposons des formations sensibilisation cybersécurité adaptées à tous les profils, y compris non techniques." },
    ],
    trainerCount: 98, avgRating: 5.0,
  },
  cloud: {
    title: "Formateur Cloud", subtitle: "AWS, Azure, GCP & DevOps",
    description: "Formateurs cloud certifiés multi-cloud pour accompagner votre migration et montée en compétences. AWS, Azure, GCP, Kubernetes, Terraform.",
    skills: ["AWS", "Azure", "GCP", "Kubernetes", "Docker", "Terraform", "Ansible", "CI/CD", "Serverless", "FinOps"],
    certifications: ["AWS Solutions Architect", "Azure Expert", "GCP Professional", "CKA", "Terraform Associate"],
    faq: [
      { q: "Proposez-vous des formations pratiques en lab ?", a: "Oui, nos formateurs cloud utilisent des environnements sandbox pour des exercices pratiques réels." },
      { q: "Pouvez-vous former sur plusieurs clouds simultanément ?", a: "Oui, nous avons des experts multi-cloud capables de couvrir AWS, Azure et GCP dans un même parcours." },
    ],
    trainerCount: 112, avgRating: 4.8,
  },
  "dev-web": {
    title: "Formateur Développeur Web", subtitle: "Frontend, Backend & Full-Stack",
    description: "Formateurs développement web experts pour former vos équipes aux technologies modernes : React, Node.js, TypeScript, Python, architectures microservices.",
    skills: ["React", "Vue.js", "Angular", "Node.js", "Python", "TypeScript", "Docker", "API REST", "GraphQL", "Next.js"],
    certifications: ["Meta Frontend", "Google Web Fundamentals", "AWS Developer", "Microsoft Azure Developer"],
    faq: [
      { q: "Proposez-vous des formations sur les frameworks modernes ?", a: "Oui, nos formateurs maîtrisent React 19, Vue 3, Next.js, Nuxt et tous les frameworks actuels." },
    ],
    trainerCount: 187, avgRating: 4.9,
  },
  data: {
    title: "Formateur Data Analyst", subtitle: "Data Science, BI & Analytics",
    description: "Experts data pour former vos équipes à l'analyse de données, la visualisation et la data science. Power BI, Tableau, Python, SQL.",
    skills: ["Python", "SQL", "Power BI", "Tableau", "Excel avancé", "R", "Spark", "Databricks", "dbt", "Looker"],
    certifications: ["Microsoft Power BI", "Tableau Desktop", "Databricks Associate", "Google Data Analytics"],
    faq: [
      { q: "Proposez-vous des formations Power BI intra-entreprise ?", a: "Oui, nous proposons des formations Power BI sur mesure, de l'initiation à l'administration avancée." },
    ],
    trainerCount: 134, avgRating: 4.7,
  },
  rh: {
    title: "Formateur RH", subtitle: "Ressources Humaines & GPEC",
    description: "Formateurs RH experts pour développer les compétences de vos équipes RH : recrutement, GPEC, droit social, paie, digital RH.",
    skills: ["Recrutement", "GPEC", "Droit social", "Paie", "SIRH", "Marque employeur", "Onboarding", "Entretiens", "Diversité & Inclusion"],
    certifications: ["SHRM", "PHR", "Certification Disc", "Coach ICF"],
    faq: [
      { q: "Proposez-vous des formations sur la transformation digitale RH ?", a: "Oui, nos formateurs couvrent les SIRH, l'IA dans le recrutement et la digitalisation des processus RH." },
    ],
    trainerCount: 89, avgRating: 4.8,
  },
  management: {
    title: "Formateur Management", subtitle: "Leadership & Conduite du Changement",
    description: "Formateurs management et leadership pour développer les compétences de vos managers : leadership, communication, gestion d'équipe, conduite du changement.",
    skills: ["Leadership", "Communication", "Gestion d'équipe", "Conduite du changement", "Agilité", "Intelligence émotionnelle", "Feedback", "Délégation"],
    certifications: ["Coach ICF", "Certification MBTI", "Certification Disc", "PMP", "Scrum Master"],
    faq: [
      { q: "Proposez-vous des formations en présentiel et distanciel ?", a: "Oui, nos formateurs management interviennent en présentiel, distanciel et hybride selon vos préférences." },
    ],
    trainerCount: 156, avgRating: 4.8,
  },
  bureautique: {
    title: "Formateur Bureautique", subtitle: "Office 365, Google Workspace & Outils Digitaux",
    description: "Formateurs bureautique certifiés Microsoft et Google pour former vos collaborateurs aux outils de productivité modernes.",
    skills: ["Excel", "Word", "PowerPoint", "Teams", "SharePoint", "Google Workspace", "Outlook", "OneNote", "Power Automate"],
    certifications: ["Microsoft Office Specialist", "Google Workspace Admin", "Microsoft 365 Certified"],
    faq: [
      { q: "Proposez-vous des formations Excel avancé ?", a: "Oui, de l'initiation aux macros VBA et Power Query, nos formateurs couvrent tous les niveaux Excel." },
    ],
    trainerCount: 203, avgRating: 4.6,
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

export default function ExpertisePage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || "ia";
  const data = EXPERTISES_DATA[slug] || EXPERTISES_DATA.ia;

  const villes = ["Paris", "Lyon", "Marseille", "Lille", "Bordeaux", "Toulouse", "Nantes", "Strasbourg"];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="py-16" style={{ background: "oklch(0.22 0.06 250)" }}>
        <div className="container">
          <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "oklch(0.55 0.04 250)" }}>
            <Link href="/" className="hover:text-amber-400 transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/expertises" className="hover:text-amber-400 transition-colors">Expertises</Link>
            <span>/</span>
            <span style={{ color: "oklch(0.73 0.18 75)" }}>{data.title}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>
            {data.title}
          </h1>
          <p className="text-lg mb-6" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>
            {data.subtitle}
          </p>
          <p className="text-base max-w-2xl mb-8" style={{ color: "oklch(0.7 0.03 250)" }}>{data.description}</p>
          <div className="flex flex-wrap gap-4 items-center">
            <Link href="/catalogue" className="btn-amber">
              Voir les formateurs <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-4 text-sm" style={{ color: "oklch(0.65 0.03 250)" }}>
              <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{data.trainerCount} formateurs</span>
              <span className="flex items-center gap-1.5"><Star className="w-4 h-4 star-filled" />{data.avgRating}/5 moyen</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {/* Compétences */}
            <div>
              <h2 className="section-title text-2xl font-black mb-6" style={{ color: "oklch(0.22 0.06 250)" }}>
                Compétences couvertes
              </h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((s) => (
                  <span key={s} className="skill-badge">{s}</span>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="section-title text-2xl font-black mb-6" style={{ color: "oklch(0.22 0.06 250)" }}>
                Certifications de nos formateurs
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.certifications.map((cert) => (
                  <div key={cert} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "oklch(0.97 0.005 250)" }}>
                    <Award className="w-5 h-5 flex-shrink-0" style={{ color: "oklch(0.73 0.18 75)" }} />
                    <span className="text-sm font-semibold" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="section-title text-2xl font-black mb-6" style={{ color: "oklch(0.22 0.06 250)" }}>
                Questions fréquentes
              </h2>
              <div className="card-premium p-6">
                {data.faq.map((item) => (
                  <FaqItem key={item.q} question={item.q} answer={item.a} />
                ))}
              </div>
            </div>

            {/* Villes */}
            <div>
              <h2 className="section-title text-2xl font-black mb-6" style={{ color: "oklch(0.22 0.06 250)" }}>
                {data.title} partout en France
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {villes.map((v) => (
                  <Link key={v} href={`/villes/${v.toLowerCase()}`}
                    className="card-premium p-4 text-center group"
                  >
                    <MapPin className="w-4 h-4 mx-auto mb-1.5" style={{ color: "oklch(0.73 0.18 75)" }} />
                    <div className="text-sm font-bold" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>{v}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="card-premium p-6">
              <h3 className="font-black text-base mb-4" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                Trouver un {data.title.toLowerCase()}
              </h3>
              <div className="space-y-3 mb-5">
                {[
                  `${data.trainerCount} formateurs disponibles`,
                  "Mise en relation sous 48h",
                  "Profils vérifiés & certifiés",
                  "Présentiel & distanciel",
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
                Autres expertises
              </h3>
              <div className="space-y-2">
                {Object.entries(EXPERTISES_DATA).filter(([k]) => k !== slug).slice(0, 5).map(([k, v]) => (
                  <Link key={k} href={`/expertises/${k}`}
                    className="flex items-center justify-between p-2.5 rounded-lg text-sm font-semibold transition-colors hover:bg-gray-50"
                    style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.35 0.05 250)" }}
                  >
                    {v.title}
                    <ArrowRight className="w-3.5 h-3.5 opacity-40" />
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
