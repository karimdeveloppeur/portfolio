# Prompt minimal — portfolio Lumo (copier-coller ~2–3 pages)

Utilise ce bloc quand le modèle a peu de contexte. Pour la spec complète (classes Tailwind, tous les ms, textes intégraux), ouvre **`PROMPT-PORTFOLIO-ULTRA-DETAILLE.md`**.

---

## Identité & objectif

Reproduire un **portfolio one-page** sombre, premium, avec mascotte **Lumo** (intro + coin écran). Contenu **français**, prénom **Karim**, email **abdoukarimdiagne95@gmail.com**. Palette : fond **#000**, texte **#E0E0E0**, accent **#007BFF**, glow **#0056b3 → #66B2FF**.

---

## Stack

- HTML + **Tailwind CDN** + **`src/style.css`** (animations Lumo, intro, marquee, services…)
- JS **vanilla** dans un seul `DOMContentLoaded`
- **Remix Icon** ; Google Fonts : **Chakra Petch** (titres), **Inter**, **Space Grotesk**, **Montserrat**, **Lora**, **Oswald**
- Three.js chargé en CDN (optionnel pour le clone ; la scène bureau est surtout **CSS 3D**)

---

## Structure page (ordre)

1. `body.intro-active` → curseur glow, **intro-overlay** (Lumo dort, bulle Zzz, réveil, chat, bouton **Commencez**), **corner-lumo** (fixe, caché jusqu’à fin intro)
2. **`main`** (opacity 0 → 1 après intro)
3. **Nav** desktop : `fixed`, `backdrop-blur`, cachée avec `-translate-y-full`, toggle au **clic sur corner-lumo**
4. **#hero** : titre (salut horaire + prénom + rôles animés scramble), sous-titre, coins décoratifs, email vertical, **scène bureau + MacBook** (menu Xcode, horloge, typewriter HTML, preview multilingue) — scène **md+** seulement
5. Séparateur : ligne fine `via-[var(--color-accent)]`
6. **#about** : photo `./img/karim.webp` ratio ~4/5, texte découpé en **spans par mot**, révélation au **scroll** + parallax photo + CTA **Travaillons ensemble** ; ticker icônes tech (**marquee 20s**)
7. **#services** : grille **md:grid-cols-6**, cartes avec ids `service-card-1`…`5`, carte centrale **Lumo** (desktop), **SVG roadmap** animé au scroll, dialogues au survol
8. **#projects** : grille 6 cols, cartes **bento** injectées en JS (image Unsplash, tags, overlay **Consulter**)
9. **#testimonials** : 2 rangées **scroll infini 30s** (gauche / droite), cartes ~280px, pause au hover
10. **#contact** : Lumo + icônes, cartes email/tél/lieu, formulaire, bouton pill **cool-button**
11. **Footer** : Dakar, nom, **citations aléatoires** (fade 300ms, rotation 10s, premier à 2.5s)

---

## Intro — comportement (ms clés)

| Phase | Durée |
|--------|--------|
| Sleep | 1000 |
| Bulle Zzz visible | 2500 |
| Touch + shake, bulle part | +400 |
| Frown | 300 |
| Jolt réveil | 500 |
| Mode chat + pause | 800 |
| API ville | `ipapi.co/json` (fallback navigateur + ville générique) |
| Avant typewriter | typing dots **1800** puis caractères **45ms** |
| Pause entre messages | **2000** |
| Après dernier message conv | final idem + **1500** puis bouton visible |

**Échap** = skip intro (même transition que clic Commencez). **`prefers-reduced-motion`** = pas d’intro, main visible, hero direct.

**Transition sortie** : Lumo vole vers le coin (**1.5s** cubic-bezier), overlay **tv-off 0.5s**, puis `hidden`.

---

## Hero — texte & rôles

- Statique : `Bonjour/Bonsoir (5h–18h), je suis Karim, ` + partie dynamique en boucle
- Rôles (polices différentes) : `développeur full-stack.` · `designer d’expériences.` · `plume & curiosité numérique.` · `créateur infatigable.`
- Scramble : **5** ticks × **40ms** par caractère ; effacement **30ms**/char ; pause lue **2500ms** entre phrases

Sous-titre type : *artisan du web, interfaces + parcours + détail pixel.*

---

## Corner Lumo (après intro)

- **Suivi regard** souris sur pupilles
- **Idle** aléatoire toutes **3–7s** (blink / jump / shake ~400ms)
- **Survol** liens/boutons/cartes : classe gasp + recoil **300ms** + particule vers la cible **100ms** ; sur **service-card** afficher une **courte phrase** dans une bulle si `#corner-lumo-bubble` existe dans le HTML

---

## About — logique scroll

- `IntersectionObserver` sur la section ; à chaque scroll : `progress` basé sur position, `eased = progress^1.2`
- Photo : `translateY(-80 * eased) scale(1 - 0.05*eased)`, opacity **1**
- Mots : `floor(eased * (totalWords+1))` premiers spans reçoivent `.visible` ; délai cascade `index * 0.02s`
- CTA si `eased > 0.9`

---

## Services & projets (rappels)

- **Roadmap** : path SVG entre centres des cartes ; `strokeDashoffset` animé après resize/draw
- **Projets** : `bentoClasses` cycliques `3,3,2,4,4,2` colonnes sur 6

---

## Dépendances réseau

`ipapi.co`, `randomuser.me` (avatars témoignages), `images.unsplash.com` (projets). Prévoir CORS / offline.

---

## Livrable attendu

`index.html` + `src/style.css` + dossier `img/` ; chemins relatifs `./img/...`, `./src/style.css`. Une seule fonction **`setupCornerLumo`** (pas de doublon). Fermeture correcte des **div** dans `#about` (containers + grille + ticker).

---

*Fin du prompt minimal — compléter avec `PROMPT-PORTFOLIO-ULTRA-DETAILLE.md` pour un clone au mot près.*
