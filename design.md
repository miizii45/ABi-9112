# Design System — Ose Te Lancer

## Concept
Landing page premium pour vendre l'eBook "Ose Te Lancer" de Abiba Sénégal. Ambiance chaleureuse, inspirante, haut de gamme. Inspiré de Stripe / Notion / Apple : minimaliste, beaucoup d'espace blanc, animations discrètes.

## Colors
- Blanc: #FFFFFF (fond principal)
- Beige clair: #F5EFE6 (fonds de sections alternées)
- Saumon doux: #E8A89A (accent principal, CTA)
- Vert menthe discret: #9FC7B5 (accent secondaire)
- Gris clair: #F7F7F7 (fonds cartes)
- Texte gris foncé: #333333
- Pas de contrastes forts, ombres très légères, coins légèrement arrondis (rounded-2xl/3xl)

## Typography
- Police: Poppins (titres) + Manrope ou Inter (corps de texte) via Google Fonts
- Titres: bold, grande taille, tracking serré
- Corps: line-height généreux, gris foncé #333333

## Layout & Components
- Beaucoup de white space
- Cartes avec ombre légère (shadow-sm/shadow-md), coins arrondis
- Boutons pill/rounded-full, couleur saumon ou vert menthe, hover léger scale/brightness
- Galerie images: coins arrondis, ombre légère, zoom discret au survol (scale-105 transition)
- Sections alternent fond blanc / beige clair
- Accordéon FAQ minimaliste
- Footer minimaliste: fond beige, texte "Développé par HouseTech — Tous droits réservés © 2026" uniquement

## Motion
- Fade-in + slight translate-y au scroll (Intersection Observer / framer-motion)
- Hover: micro-interactions boutons (scale 1.02, shadow increase)
- Zoom très discret sur images de galerie au survol
- Pas d'animations lourdes/flashy

## Sections (ordre)
1. Hero — titre, bénéfice principal, 2 CTA (Acheter maintenant / Découvrir le contenu), visuel du livre
2. Pourquoi ce guide ? — pain points avec checkmarks
3. Ce que tu découvriras — cartes chapitres avec icônes minimalistes (lucide-react)
4. Galerie images (photos auteure en valeur)
5. À propos de Abiba Sénégal — photo gauche / texte droite
6. Pourquoi acheter ce guide ? — grille de bénéfices avec icônes
7. Témoignages — cartes premium
8. Prix — carte de vente, 5000 FCFA, bouton "Je télécharge mon eBook" (WhatsApp/mailto)
9. Réserver un accompagnement — bouton Contact
10. FAQ — accordéon
11. CTA final — fond beige clair, grand bouton d'achat
12. Footer minimaliste

## Contact placeholders
- WhatsApp/téléphone factice: +1234567890 (wa.me/1234567890)
- Email factice: contact@osetelancer.com

## Assets
- Book cover: /book-cover_*.png (generated)
- Author photos: /author/author-1.jpg, author-2.jpg, author-3.jpg
