/* ============================================================
   NEXYTAL TRAINERS — Page Contact
   Formulaire de contact, informations, carte
   ============================================================ */

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageSquare } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="py-16" style={{ background: "oklch(0.22 0.06 250)" }}>
        <div className="container">
          <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "oklch(0.73 0.18 75)", fontFamily: "'Outfit', sans-serif" }}>Contact</p>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Parlons de votre projet
          </h1>
          <p className="text-base max-w-xl" style={{ color: "oklch(0.7 0.03 250)" }}>
            Notre équipe est disponible pour répondre à toutes vos questions et vous accompagner dans votre projet de formation.
          </p>
        </div>
      </div>

      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact info */}
          <div className="space-y-5">
            {[
              { icon: Phone, title: "Téléphone", value: "+33 1 23 45 67 89", sub: "Lun-Ven 9h-18h" },
              { icon: Mail, title: "Email", value: "contact@nexytal-trainers.fr", sub: "Réponse sous 24h" },
              { icon: MapPin, title: "Adresse", value: "15 Rue de la Formation", sub: "75008 Paris, France" },
              { icon: Clock, title: "Horaires", value: "Lundi – Vendredi", sub: "9h00 – 18h00" },
            ].map(({ icon: Icon, title, value, sub }) => (
              <div key={title} className="card-premium p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "oklch(0.73 0.18 75 / 0.1)" }}>
                  <Icon className="w-5 h-5" style={{ color: "oklch(0.73 0.18 75)" }} />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: "oklch(0.6 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>{title}</div>
                  <div className="text-sm font-bold" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>{value}</div>
                  <div className="text-xs" style={{ color: "oklch(0.6 0.04 250)" }}>{sub}</div>
                </div>
              </div>
            ))}

            {/* Chat CTA */}
            <div className="p-5 rounded-xl" style={{ background: "oklch(0.22 0.06 250)" }}>
              <MessageSquare className="w-8 h-8 mb-3" style={{ color: "oklch(0.73 0.18 75)" }} />
              <h3 className="font-black text-base text-white mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>Chat en direct</h3>
              <p className="text-xs mb-3" style={{ color: "oklch(0.65 0.03 250)" }}>Notre chatbot RH répond instantanément à vos questions.</p>
              <button className="btn-amber text-sm w-full justify-center">
                Démarrer le chat
              </button>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="card-premium p-16 text-center">
                <CheckCircle2 className="w-16 h-16 mx-auto mb-4" style={{ color: "oklch(0.65 0.2 145)" }} />
                <h3 className="text-2xl font-black mb-3" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                  Message envoyé !
                </h3>
                <p className="text-sm" style={{ color: "oklch(0.5 0.04 250)" }}>
                  Merci pour votre message. Notre équipe vous répondra sous 24 heures ouvrées.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card-premium p-8 space-y-5">
                <h2 className="text-xl font-black mb-2" style={{ fontFamily: "'Outfit', sans-serif", color: "oklch(0.22 0.06 250)" }}>
                  Envoyez-nous un message
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>Nom complet *</label>
                    <input type="text" required placeholder="Votre nom" value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-premium" />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>Email *</label>
                    <input type="email" required placeholder="votre@email.com" value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input-premium" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>Sujet *</label>
                  <input type="text" required placeholder="Objet de votre message" value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="input-premium" />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "oklch(0.4 0.04 250)", fontFamily: "'Outfit', sans-serif" }}>Message *</label>
                  <textarea required rows={6} placeholder="Décrivez votre demande en détail..."
                    value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="input-premium resize-none" />
                </div>
                <button type="submit" className="btn-amber w-full justify-center py-4 text-base">
                  Envoyer le message <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
