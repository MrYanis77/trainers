# Brainstorm Design — Nexytal Trainers

## Contexte
Site premium spécialisé dans le recrutement et la mise à disposition de formateurs experts.
Palette demandée : bleu nuit / blanc / orange clair.
Inspiration : Malt, Comet, LinkedIn Talent Solutions, Orsys.

---

<response>
<probability>0.07</probability>
<text>
**Approche 1 — Corporate Noir Élégant**

**Design Movement:** Corporate Brutalism raffiné — lignes nettes, contrastes forts, espaces dramatiques.

**Core Principles:**
1. Contraste extrême : bleu nuit profond (#0A1628) vs blanc pur, avec accents orange (#F97316)
2. Typographie asymétrique : titres en gras extra-large décalés sur la gauche, corps de texte léger
3. Sections divisées par des diagonales subtiles (clip-path) plutôt que des séparateurs horizontaux
4. Micro-animations de révélation au scroll (fade-up + slide-in)

**Color Philosophy:** Bleu nuit comme fond dominant pour inspirer confiance et autorité ; orange comme signal d'action et d'énergie ; blanc pour la lisibilité et l'aération.

**Layout Paradigm:** Grille asymétrique — colonnes de largeurs inégales, texte et visuels en tension dynamique. Pas de centrage systématique.

**Signature Elements:**
- Lignes horizontales fines en orange comme séparateurs de sections
- Numéros de sections en très grand format en arrière-plan (opacity 5%)
- Badges de compétences avec bordure orange et fond transparent

**Interaction Philosophy:** Chaque survol révèle une information supplémentaire ; les cartes de formateurs s'élèvent légèrement avec une ombre portée colorée.

**Animation:** Entrées en stagger (80ms) pour les listes, transitions de page en slide horizontal, curseur personnalisé sur desktop.

**Typography System:** Syne (titres, extra-bold) + DM Sans (corps, regular/medium) — duo moderne et distinctif.
</text>
</response>

<response>
<probability>0.06</probability>
<text>
**Approche 2 — Tech Lumineux Premium**

**Design Movement:** SaaS RH Tech — inspiré des startups licornes européennes (Malt, Alan, Qonto).

**Core Principles:**
1. Fond blanc immaculé avec sections alternant blanc et bleu nuit très léger (#F0F4FF)
2. Cartes avec ombres douces multicouches et bordures subtiles
3. Illustrations géométriques abstraites en bleu/orange comme éléments décoratifs
4. Navigation mega-menu avec colonnes organisées et icônes colorées

**Color Philosophy:** Blanc dominant pour la clarté et la modernité ; bleu nuit (#0D1B3E) pour les sections d'impact ; orange (#FF6B35) comme accent dynamique sur les CTA et highlights.

**Layout Paradigm:** Colonnes fluides avec breakpoints généreux ; sections hero à deux colonnes (texte gauche, visuel droit) ; grille de cartes à 3 colonnes sur desktop.

**Signature Elements:**
- Gradient subtil bleu→transparent en arrière-plan des sections hero
- Avatars de formateurs avec badge de disponibilité coloré
- Compteurs animés pour les chiffres clés

**Interaction Philosophy:** Interface réactive et fluide ; filtres de recherche avec animation de mise à jour instantanée ; formulaires conversationnels step-by-step.

**Animation:** Scroll-triggered reveals avec Framer Motion, compteurs qui s'incrémentent à l'entrée dans le viewport, hover cards avec élévation et ombre.

**Typography System:** Plus Jakarta Sans (titres) + Inter (corps) — lisibilité maximale, modernité assumée.
</text>
</response>

<response>
<probability>0.08</probability>
<text>
**Approche 3 — Élégance Architecturale (CHOISI)**

**Design Movement:** Modernisme Suisse appliqué au digital RH — rigueur, hiérarchie, sophistication.

**Core Principles:**
1. Bleu nuit (#0B1D3A) comme couleur d'autorité ; orange (#F59E0B) comme couleur d'action ; blanc (#FAFAFA) comme respiration
2. Typographie fortement hiérarchisée : tailles très contrastées entre titres et corps
3. Espaces généreux — sections aérées avec padding vertical important
4. Éléments graphiques minimalistes : points, lignes, cercles comme motifs décoratifs

**Color Philosophy:** Le bleu nuit profond évoque la fiabilité et l'expertise corporate ; l'orange ambre est chaleureux et humain (formateurs = personnes) ; le blanc crée de l'air et de la lisibilité premium.

**Layout Paradigm:** Structure en bandes horizontales alternées (bleu nuit / blanc) avec des éléments qui "débordent" d'une bande à l'autre pour créer de la continuité visuelle. Navigation latérale sur desktop pour les pages longues.

**Signature Elements:**
- Barre verticale orange à gauche des titres de section (accent line)
- Cartes formateurs avec photo en noir & blanc qui se colorise au survol
- Fond de hero avec motif géométrique subtil (points en grille, opacity 10%)

**Interaction Philosophy:** Transitions douces et intentionnelles ; chaque action a un retour visuel immédiat ; le scroll est accompagné d'indicateurs de progression.

**Animation:** Fade-up au scroll (200ms ease-out), stagger 60ms sur les grilles de cartes, compteurs animés pour les KPIs, parallaxe légère sur le hero.

**Typography System:** Outfit (titres, 700/800) + Nunito Sans (corps, 400/600) — duo moderne, accessible, distinctif sans être excentrique.
</text>
</response>

---

## Approche retenue : Élégance Architecturale (Approche 3)

Palette : #0B1D3A (bleu nuit) · #F59E0B (orange ambre) · #FAFAFA (blanc) · #1E3A5F (bleu secondaire)
Typographie : Outfit (titres) + Nunito Sans (corps)
Layout : Bandes alternées, éléments débordants, accent lines orange
