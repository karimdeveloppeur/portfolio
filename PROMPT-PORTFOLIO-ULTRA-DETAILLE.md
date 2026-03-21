# Prompt ultra-détaillé — clone du portfolio « Karim / Lumo »

Document généré à partir du dépôt réel (`index.html`, `src/style.css`, scripts inline). À coller dans un chat IA pour reproduire la structure, les timings et les textes au plus près.

**Version courte (2–3 pages)** pour contexte limité : voir **`PROMPT-PORTFOLIO-MINIMAL.md`** dans le même dossier.

---

## 1. Stack & fichiers

| Élément | Valeur |
|--------|--------|
| HTML5 | `lang="en"` (contenu FR majoritaire) |
| CSS | `src/style.css` + bloc `<style>` inline dans `index.html` (projets, témoignages, boutons) |
| JS | Script inline unique dans `DOMContentLoaded` |
| Tailwind | CDN `https://cdn.tailwindcss.com` |
| Icônes | Remix Icon `cdn.jsdelivr.net/npm/remixicon@4.2.0` |
| Three.js | `cdnjs` `three.min.js` r134 (chargé ; effets principaux en CSS) |
| Polices Google | `Chakra+Petch:wght@700`, `Inter:wght@400;600;700`, `Space+Grotesk`, `Lora`, `Montserrat`, `Oswald:wght@700` |

**Body initial :** `class="intro-active"`  
**Éléments globaux :** `.cursor-glow`, `#intro-overlay`, `#corner-lumo`, `<main>` avec `opacity: 0` (CSS) puis `style.opacity = '1'` après intro.

---

## 2. Variables CSS (`:root` dans `style.css`)

```text
--color-bg: #000000
--color-text: #E0E0E0
--color-accent: #007BFF
--color-subtle: #6C757D
--color-glow-deep: #0056b3
--color-glow-mid: #007BFF
--color-glow-bright: #66B2FF
--font-main: 'Inter', …
--font-special: 'Chakra Petch', sans-serif
--ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1)
```

**Séparateurs de section (répétés) :**  
`div` avec classes Tailwind : `mt-8 mb-6 h-px w-20 bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent mx-auto`

---

## 3. Intro Lumo — structure DOM (ids / classes)

- `#intro-overlay.intro-overlay`
- `#wakeup-container.wakeup-container`
- `.lumo-sunrise-halo` > `.layer.layer-1|2|3`
- `#dream-bubble.dream-bubble` — texte **« Zzz »**
- `#lumo-character.lumo-character` > `.lumo-eyes` > 2× `.lumo-eye`, `.lumo-mouth`
- `#chat-bubble-container.chat-bubble-container` > `.chat-bubble` > `#chat-content` (typing : `.typing-dots` avec 3 `span`)
- `#enter-button.enter-button` — libellé **« Commencez »**

**Coin :** `#corner-lumo.corner-lumo` (yeux avec `.lumo-pupil`).

---

## 4. Intro — timings (ms) et enchaînement (`runIntroSequence`)

| Étape | Durée / détail |
|------|----------------|
| Classe `sleeping` sur Lumo | immédiat |
| Pause | **1000** ms |
| Bulle rêve `visible` | **2500** ms |
| `touched` + `shaken` sur container, bulle disparaît (transition **0.2s** opacity/transform) | puis **400** ms |
| Retrait `touched`, ajout `frowning` | **300** ms |
| Retrait `sleeping`/`frowning`, ajout `waking-up-jolt` | **500** ms |
| Retrait `waking-up-jolt`, ajout `awake`, `chat-mode` sur container, `chat-visible` sur overlay | puis **800** ms |
| Fetch `https://ipapi.co/json/` (ville ; repli : `d'Internet`, navigateur parsé depuis UA) | async |
| Pour **chaque** message de la conversation tirée au hasard | |
| → `lumoCharacter.className = 'lumo-character awake ' + reaction` | pause **400** ms |
| → `typing` sur container, dots dans chat, puis après **1800** ms : `typewriter` (voir §5) | fin typewriter |
| → pause **2000** ms avant message suivant |
| Message final (même pattern typing **1800** ms + typewriter) | puis **1500** ms |
| `lumoCharacter.className = 'lumo-character awake smiling'` ; `enterButton.classList.add('visible')` | |

**Réactions Lumo (classes suffixées après `awake `) :** `observing`, `awake`, `smiling`, `waking-up-jolt`.

---

## 5. Textes d’intro — mot pour mot

### Jeux de conversation (un tiré au hasard : `conversations[Math.floor(Math.random() * 4)]`)

**Set 1 — Ville**

1. `Quel accueil chaleureux : une visite qui arrive depuis ${info.city}, comme une petite lumière sur la carte.`
2. `Je suis Lumo — votre compagnon pour ce tour dans les coulisses du site.`
3. `Ici s’ouvre l’univers que Karim façonne : un lieu où le design et le code se répondent, sans bruit superflu.`

**Set 2 — Navigateur**

1. `Vous naviguez avec ${info.browser} — un choix idéal pour savourer chaque détail, chaque transition.`
2. `Je veille à ce que tout s’aligne, quelle que soit la fenêtre par laquelle vous regardez.`
3. `Karim peaufine ses créations jusqu’à ce qu’elles vous enveloppent — pas seulement à l’écran, dans l’expérience entière.`

**Set 3 — Présentation**

1. `Ce portfolio n’est pas une vitrine figée : c’est une traversée.`
2. `Chaque section est un chapitre ; chaque projet, une intention devenue réalité.`
3. `Laissez la curiosité prendre le volant — ici, elle trouve toujours matière à s’épanouir.`

**Set 4 — Rôle de Lumo**

1. `Mon rôle ? Être votre fil conducteur dans ce petit monde interactif.`
2. `Je veille à un parcours fluide, lisible, presque silencieux — comme les meilleures interfaces.`
3. `Quand vous serez prêt, l’exploration n’aura plus qu’à commencer.`

### Messages finaux (un au hasard)

- `La porte est ouverte : un clic, et vous entrez dans l’expérience.`
- `Je vous souhaite une belle découverte — le bouton « Commencez » vous attend.`
- `À vous de jouer : appuyez, respirez, et laissez-vous porter par la visite.`

### Détection navigateur (chaînes retournées)

Firefox / Edge / Chrome / Safari / sinon `un super navigateur`.

---

## 6. Typewriter intro (`typewriter`)

- **Vitesse :** **45** ms par caractère
- Crée un `<p class="chat-text">` dans `#chat-content`

---

## 7. Transition vers le site (`transitionToSite`)

| Action | Timing |
|--------|--------|
| Opacité bouton + bulle → 0 | puis **200** ms |
| Transform Lumo : `translate(...) scale(...) rotate(360deg)`, transition **`1.5s`** `cubic-bezier(0.6, -0.28, 0.74, 1)` | attente **1500** ms |
| Masquer Lumo intro, `cornerLumo.classList.add('visible')`, `introOverlay.classList.add('tv-off')` | **500** ms |
| `introOverlay.classList.add('hidden')`, `mainContent.style.opacity = '1'`, retirer `intro-active`, `startHeroAnimations()` | |

**Effet TV off (CSS) :** classe `.intro-overlay.tv-off` → animation `tv-off-effect` **0.5s** ease-out.

**Échap :** si `body.intro-active`, `preventDefault` + `transitionToSite()`.

**Reduced motion :** si `prefers-reduced-motion: reduce` : intro masquée (`display: none`), `main` opacity 1, `corner-lumo.visible`, `startHeroAnimations()` direct.

---

## 8. Navigation desktop

```text
nav#desktop-nav.hidden.md:flex.fixed.top-0.left-0.right-0.bg-black/30.backdrop-blur-md.p-4.items-center.text-white.z-50.transform.-translate-y-full.transition-transform.duration-500.ease-in-out
```

- Intérieur : `container mx-auto flex justify-between items-center`
- Logo : `a.text-2xl.font-bold.text-gray-100` + `font-family: 'Chakra Petch'` — texte **Karim**
- Liens : `flex gap-8`, liens `hover:text-blue-400 transition-colors` → Home `#hero`, About `#about`, Projects `#projects`

**Toggle :** clic sur `#corner-lumo` → classe `lumo-eyes-closed` **200** ms puis `desktopNav.classList.toggle('-translate-y-full')`, puis retrait yeux fermés **300** ms.

---

## 9. Hero — classes Tailwind principales

**Section :**  
`#hero.relative.min-h-screen.flex.flex-col.justify-center.p-4.sm:p-8.overflow-hidden`

**Grille contenu :**  
`#hero-parallax-content.container.mx-auto.grid.grid-cols-1.md:grid-cols-2.gap-8.items-start.h-full.flex-grow`

**Colonne texte :**  
`flex flex-col justify-center items-center md:items-start h-full py-8 z-10 text-center md:text-left`

**Titre :**  
`h1#hero-main-text.text-5xl.md:text-7xl.font-bold.text-gray-100.mb-4` + Chakra Petch  
- `#hero-static-text` (vide, rempli en JS)  
- `#hero-dynamic-text.gradient-text`  
- `#hero-cursor` contenu `_`

**Sous-titre (#hero-description-text) :**  
`text-lg md:text-xl text-gray-400 max-w-md mb-8 leading-relaxed`  
Texte actuel :  
`Artisan du web, je relie esthétique et technique : interfaces lisibles, parcours fluides et produits numériques mémorables — du premier jet au dernier pixel.`

**Coins / sociaux :** bordures `border-blue-700`, `w-16 h-16`, email sur ligne `rotate-90` avec `mailto:abdoukarimdiagne95@gmail.com`

**Colonne scène bureau :**  
`hidden md:flex relative w-full md:h-full items-start justify-center pt-8`  
Wrapper : `scale-100 md:scale-150`, `perspective: 1500px`, `transform-style-3d` sur scène.

---

## 10. Hero — animation des rôles (`startHeroAnimations`)

- **Condition heure :** `hour < 5 || hour >= 18` → **« Bonsoir, »** sinon **« Bonjour, »**
- **Statique :** ` je suis Karim, ` (espace final conservée avant le dynamique)

**Rôles (boucle infinie) :**

| Texte | fontFamily JS |
|-------|----------------|
| `développeur full-stack.` | `'Space Grotesk', sans-serif` |
| `designer d’expériences.` | `'Montserrat', sans-serif` |
| `plume & curiosité numérique.` | `'Lora', serif` |
| `créateur infatigable.` | `'Oswald', sans-serif` |

**Scramble :** caractères `!<>-_/[]{}â€"=+*#?_éàç` (note : séquence `â€"` = em dash UTF-8 mal interprétée dans le fichier source) ; **5** itérations par lettre, intervalle **40** ms ; espaces sans scramble.

**Pause phrase complète :** **2500** ms  
**Suppression caractère par caractère :** **30** ms entre chaque  
**Pause entre phrases :** **500** ms

---

## 11. MacBook — mini animations

- **Horloge menu bar :** `updateClock` chaque **1000** ms, format `HH:mm`
- **Démarrage typewriter code :** `setTimeout(typewriterEffect, 1000)`
- **Ligne typewriter :** entre caractères `50 + Math.random() * 50` ms ; nouvelle ligne **200** ms ; reset boucle après **3000** ms

**Lignes `codeLines` (ordre) :**

```text
<!DOCTYPE html>
<html>
<head>
  <title>Mon Portfolio</title>
</head>
<body>
  <h1>Bienvenue!</h1>
  <p>Découvrez mes projets.</p>
</body>
</html>
```

**Welcome preview (`#welcome-text-preview`) :** rotation toutes les **2500** ms :  
`Bienvenue!` `Welcome!` `¡Bienvenido!` `مرحبا!` `नमस्ते!` `欢迎!` `On njaaraama!`

---

## 12. Parallax hero

**Scroll (`setupHeroParallax`) :**  
`progress = clamp(-rect.top / rect.height, 0, 1)`  
`transform: translateY(progress * -80px) scale(1 - progress * 0.5) rotateX(progress * 5deg)`  
`opacity: 1 - progress`

**Souris (`setupParallax`) :** si `scrollY < innerHeight` :  
`rotateY(x * 3deg) rotateX(-y * 3deg)` avec x,y normalisés dans [-1,1].

---

## 13. Section About

**Section :** `#about.py-20.lg:py-32.relative.overflow-hidden`

**Grille :** `grid grid-cols-1 lg:grid-cols-12 gap-12 items-center` dans double `container mx-auto px-4`

**Photo :**  
`#about-photo-container.lg:col-span-5` > `div.relative.p-8` > coins `w-24 h-24 border-blue-700/50`  
`img#about-photo` :  
`relative w-full max-w-md mx-auto rounded-xl shadow-2xl object-cover aspect-[4/5] src="./img/karim.webp" alt="Portrait de Karim" width="480" height="600" decoding="async" fetchpriority="high"`

**Titre :** `#about-title.gradient-text.text-4xl.lg:text-5xl.font-bold.mb-8` + transition inline `transform 0.5s, opacity 0.5s`

**Texte :** `#about-text-content.text-xl.text-gray-300.space-y-4` — chaque mot dans `<p class="about-line"><span>...</span></p>` (contenu actuel : paragraphes sur Karim, Sénégal, full-stack, design, objectifs).

**Bouton :** `#about-contact-btn`  
`bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition opacity-0` — texte **Travaillons ensemble** → `#contact`

**Scrollytelling (JS) :**  
- `IntersectionObserver` sur `#about`, `threshold: 0.01`  
- `progress = (innerHeight - rect.top) / innerHeight`, clamp 0–1, `easedProgress = pow(progress, 1.2)`  
- Photo : `translateY(easedProgress * -80px) scale(1 - easedProgress * 0.05)`, `opacity: '1'`  
- Mots : `wordsToShow = floor(easedProgress * (totalWords + 1))`, classe `.visible` sur spans  
- `transitionDelay` par mot : `index * 0.02` s  
- CTA visible si `easedProgress > 0.9` : opacity 1, `translateY(0)` sinon opacity 0, `translateY(20px)`

**CSS spans (.about-line span) — inline + style.css :**  
État initial : `opacity: 0.1`, `translateY(25px) rotateX(-30deg) scale(0.95)`, transition **0.7s** cubic-bezier(0.25, 1, 0.5, 1)  
`.visible` : `opacity: 1`, transform identité

**Ticker :** `mt-24` > titre `text-center text-2xl font-semibold text-gray-400 mb-8` **Mes Outils Préférés**  
`div.relative.overflow-hidden` > `div.flex.animate-marquee` > `div.flex.items-center.space-x-12.px-6` + icônes Remix (liste dans le HTML : HTML5, CSS3, JS, TS, React, Vue, Tailwind, Bootstrap, Node, PHP, DB, Firebase, Server, Python, Java, etc., Blender, Figma, Blogger, WordPress, Git, GitHub, Docker).

**Marquee CSS (`style.css`) :**

```css
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-marquee {
  animation: marquee 20s linear infinite;
}
```

---

## 14. Services

**Section :** `#services.py-10.lg:py-16.relative.overflow-hidden`

**Titre mobile :** `gradient-text text-4xl font-bold mb-8 text-center md:hidden` — **Mes Services**  
**Titre desktop :** `absolute top-32 right-8 hidden md:flex` — ligne rotée 90°, texte uppercase tracking-widest **Mes Services**

**Conteneur bento :** `#bento-grid-container.relative.w-full.max-w-4xl.mx-auto`  
**SVG :** `#services-roadmap` path `#dynamic-roadmap-path` stroke 2, gradient `roadmap-gradient`  
**Grille :** `#bento-grid.grid.grid-cols-1.md:grid-cols-6.gap-6.relative.z-10.items-start`

**Cartes (ids pour JS) :**

| id | classes grille | Titre | Icône bg |
|----|----------------|-------|----------|
| service-card-1 | `col-span-full md:col-span-3 p-6` | Développement Web | ri-window-fill |
| service-card-2 | md:col-span-3 | UI/UX Design | ri-pencil-ruler-2-fill |
| service-card-lumo | `hidden md:flex col-span-full md:col-span-2` … | (Lumo central) | — |
| service-card-3 | md:col-span-4 | Bots & Automatisations | ri-robot-2-fill |
| service-card-5 | md:col-span-3 | Rédaction Technique | ri-quill-pen-fill |
| service-card-4 | md:col-span-3 | Sécurité & Optimisation | ri-shield-check-fill |

**Texte sous Lumo services :** `Lumo, votre guide, s'assure que chaque détail est parfait.`

**Roadmap :** `drawRoadmap` au resize ; dash animé : `strokeDashoffset` de pathLength → 0 après **100** ms

**Parallax cartes au scroll dans section :** `translateY((progress - 0.5) * -speed)` avec speed `(index % 3 + 1) * 20`, Lumo container `(progress - 0.5) * -60`

**Dialogues bulle Lumo services (`lumoDialogues`) :**

- service-card-1 : `Le web est une toile. J'aime y peindre.`
- service-card-2 : `Le design, c'est l'intelligence visible.`
- service-card-3 : `Laissez-moi discuter avec vos utilisateurs.`
- service-card-4 : `Une forteresse numérique impénétrable.`
- service-card-5 : `Transformer le complexe en simple.`

**Corner Lumo — bulles survol cartes (`serviceDialogues`)** (dans `setupCornerLumo`, une seule fonction) :

- service-card-1 : `Créons un site web incroyable.`
- service-card-2 : `Le design, c'est ma passion.`
- service-card-3 : `Automatiser, c'est la vie !`
- service-card-4 : `La sécurité avant tout.`
- service-card-5 : `Des mots clairs pour des idées complexes.`

**Particles :** classe `.lumo-particle`, variables `--target-x`, `--target-y` ; recoil `lumo-launching` retiré après **300** ms ; particule lancée après **100** ms  
**Idle corner Lumo :** toutes les **3000 + random(4000)** ms, animation aléatoire parmi `lumo-blinking`, `lumo-jump`, `lumo-shake`, durée **400** ms

---

## 15. Projets

**Section :** `#projects.py-10.lg:py-16.relative.overflow-hidden`  
**Grille injectée :** `#projects-grid-content.grid.grid-cols-1.md:grid-cols-6.gap-6.items-start`

**Classes bento JS (ordre cyclique) :**  
`md:col-span-3`, `md:col-span-3`, `md:col-span-2`, `md:col-span-4`, `md:col-span-4`, `md:col-span-2`

**Carte générée :** `project-card` + classe span  
- `img.project-card-img`  
- `project-card-content` : `h3.text-xl.font-bold.text-white`, `p.text-sm.text-gray-400.mt-1`  
- `project-card-hover-content` : tags `bg-gray-900/50 text-blue-300 text-xs font-semibold px-3 py-1 rounded-full border border-blue-800`  
- lien `cool-button` : **Consulter** + `ri-arrow-right-line ml-1`

**CSS inline (carte) :**  
border-radius 1rem, border `rgba(255,255,255,0.1)`, bg `rgba(255,255,255,0.05)`, backdrop blur 10px, hover `translateY(-5px)`, shadow 10px 30px  
Image height **250** px, object-fit cover, hover scale 1.05  
**cool-button :** padding 0.6rem 1.5rem, bg `#2563eb`, uppercase, letter-spacing 0.05em, border 2px `#2563eb`, transition 0.3s ease **0.1s** delay, translateY(10px) default, hover transparent / text `#3b82f6`

**Données projet (titres + tags) :** voir tableau `projectsData` dans `index.html` (6 entrées Unsplash + tags).

---

## 16. Témoignages

**Section :** `#testimonials` — titres **Ils parlent de moi** (même pattern vertical/horizontal que services/projets)

**Rows :**  
`testimonial-row-container.overflow-hidden.relative` + `testimonial-row.flex.flex-nowrap.gap-6.py-4`  
id `testimonial-row-1` / `testimonial-row-2`  
Row1 : classe `scroll-left` ; Row2 : `scroll-right`

**Animation CSS :**  
`scroll-left` / `scroll-right` **30s** linear infinite  
Keyframes : left `translateX(0)` → `translateX(-100%)` ; right `translateX(-100%)` → `translateX(0)`  
Pause au hover : `animation-play-state: paused`  
Mask : `linear-gradient(to right, transparent, black 20%, black 80%, transparent)`

**Carte :** width **280** px, padding 1.5rem, border-radius 1.25rem, etc. (voir bloc `<style>`)

**Contenu :** 10 témoignages (avatars randomuser, noms, textes Karim) — copier depuis `testimonialsData` dans le JS.

---

## 17. Contact

**Section :** `#contact.py-10.lg:py-16` — titre **Contactez-moi**

**Grille :** `grid grid-cols-1 lg:grid-cols-2 gap-12 items-start`

**Colonne Lumo :**  
`lg:col-span-1 … p-8 bg-black/20 backdrop-blur-md rounded-2xl border border-blue-900/50 shadow-2xl shadow-black/40 min-h-[500px] mt-8`  
`#lumo-contact-interactive-area`, `#lumo-contact-char` `w-40 h-40 cursor-pointer`, icônes gravitantes `ri-mail-fill`, `ri-message-3-fill`, `ri-phone-fill`, `ri-map-pin-fill`

**Cartes infos :** `contact-info-card` — Email **abdoukarimdiagne95@gmail.com**, Tél **+221 77 308 61 29**, **Dakar, Sénégal**

**Formulaire :** `bg-black/20` … `focus:ring-2 focus:ring-blue-500`, champs Nom, Email, Sujet, Message, bouton submit `cool-button` **Envoyer le message**

**Dialogues survol Lumo contact :**

- `N'hésitez pas à me contacter !`
- `Discutons de votre prochain projet !`
- `Un message, et l'aventure commence.`

---

## 18. Footer

`footer.relative.w-full.max-w-5xl.mx-auto.mt-32.mb-12.px-4`  
Carte : `p-8 lg:p-12 bg-black/20 backdrop-blur-md rounded-2xl border border-blue-900/50`  
Coins `w-16 h-16 border-blue-700`  
Grille 3 cols : **Crafted in the heart of Dakar 🇸🇳**, **Karim**, citation `#quote-display` (italic, min-h 56px, transition opacity 300ms), email mailto

**Citations (`setupFooterQuotes`) :**  
Liste de 5 strings (Alan Kay, simplicité, humour/code, Steve Jobs, Einstein)  
Premier affichage après **2500** ms ; puis toutes les **10000** ms ; fade opacity 0 → texte `« … »` → opacity 1 après **300** ms

---

## 19. Intersection Observer sections

`main > section:not(#hero)` — `threshold: 0.2`  
Enfants `.fade-in-slide-up` reçoivent `is-visible` avec délai `index * 150` ms (note : peu d’éléments ont cette classe dans le HTML actuel).

---

## 20. Footer technique à mentionner dans le prompt IA

- **Ne pas dupliquer** `function setupCornerLumo` : une seule implémentation (yeux, idle, particules, bulle coin, clic nav).
- Vérifier **fermeture des divs** dans `#about` (double container + grille + ticker).
- `html lang` peut passer à `fr` si tout le contenu est FR.
- Dépendance réseau : `ipapi.co`, `randomuser.me`, `images.unsplash.com`.

---

*Fin du document — copier depuis la section 1 ou joindre ce fichier au chat IA.*
