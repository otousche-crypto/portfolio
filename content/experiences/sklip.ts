// ─── EXPÉRIENCE : Sklip (Product Designer & Builder, 2026) ───
// Projet personnel solo : conception produit, étude de marché et développement
// (assisté par IA, méthode BMAD) d'un outil web pour DJ scratchers.
// Les images sont dans public/experiences/sklip/.
// Chaque champ texte est bilingue : { fr: '...', en: '...' }.

import type { Experience } from '../../src/lib/content-types';

export const sklip: Experience = {
  id: 'sklip',
  titre: { fr: 'Product Designer & Builder', en: 'Product Designer & Builder' },
  annee: '2026',
  entreprise: 'Sklip Studio',
  description: {
    fr: 'Outil web de composition de skip-proofs pour DJ scratchers — du constat de marché au produit testable, conçu et développé en solo.',
    en: 'Web tool for scratch DJs to compose custom skip-proofs — from market insight to a testable product, designed and built solo.',
  },
  logourl: '/experiences/sklip/logo.png',
  hero_image_url: '/experiences/sklip/composer-shot.png',
  project_title: {
    fr: 'Sklip — Outil de composition de skip-proofs pour DJ scratchers',
    en: 'Sklip — Skip-proof composition tool for scratch DJs',
  },
  role_duration: { fr: 'Product Designer & Builder · 2026', en: 'Product Designer & Builder · 2026' },
  product_name: 'Sklip',
  is_clickable: true,
  access_code: 'SKLIP2026',

  keyFigures: [
    { label: 'Marché total (TAM)', value: '~90 000 scratch DJs', icon: 'Globe' },
    { label: 'Marché accessible (SAM)', value: '~54 000 DJs équipés DVS', icon: 'Users' },
    { label: 'Concurrent web direct identifié', value: 'Aucun', icon: 'Award' },
    { label: 'Durée d\'un tour de platine', value: '1800 ms', icon: 'Target' },
  ],

  contentBlocks: [
    // ─── Contexte ───
    {
      type: 'heading',
      content: { text: { fr: 'Contexte', en: 'Context' }, level: 2, alignment: 'left' },
    },
    {
      type: 'text',
      content: {
        text: {
          fr: `Les DJs de scratch jouent sur des vinyles de contrôle reliés à un logiciel : c'est le DVS (Serato, Traktor, Phase). Ils y chargent des boucles <strong>skip-proof</strong> : le même son répété à chaque tour du disque. Si l'aiguille saute pendant un scratch, elle retombe au même endroit du son et la routine continue.

À 33⅓ tours par minute, un tour dure exactement <strong>1800 ms</strong>. Une boucle de 1818 ms, calée sur 33 tours, dérive de 18 ms à chaque tour. Cette contrainte physique est devenue la règle centrale du produit.`,
          en: `Scratch DJs play on control vinyl connected to software: a DVS (Serato, Traktor, Phase). They load <strong>skip-proof</strong> loops onto it: the same sound repeated on every turn of the record. If the needle skips mid-scratch, it lands back on the same spot of the sound and the routine goes on.

At 33⅓ RPM, one turn lasts exactly <strong>1800 ms</strong>. A 1818 ms loop, based on 33 RPM, drifts by 18 ms on every turn. That physical constraint became the product's core rule.`,
        },
        alignment: 'left',
      },
    },

    // ─── Méthode : BMAD ───
    {
      type: 'heading',
      content: { text: { fr: 'Méthode : le framework BMAD', en: 'Method: the BMAD framework' }, level: 2, alignment: 'left' },
    },
    {
      type: 'text',
      content: {
        text: {
          fr: `Seul sur le projet, j'ai utilisé <strong>BMAD</strong> (Breakthrough Method for Agile AI-Driven Development), un framework open source qui organise le travail avec l'IA comme une équipe produit : un analyste, un product manager, un architecte, un UX designer, un développeur. Chaque agent produit un livrable écrit et versionné, qui sert d'entrée au suivant.

L'intérêt pour moi : <strong>garder la rigueur d'une équipe sans en avoir une.</strong> Rien ne se code sans exigence écrite, aucune exigence n'existe sans décision d'architecture qui la porte, et chaque story est développée puis relue dans un contexte neuf.`,
          en: `Working alone, I used <strong>BMAD</strong> (Breakthrough Method for Agile AI-Driven Development), an open-source framework that organises AI work like a product team: an analyst, a product manager, an architect, a UX designer, a developer. Each agent produces a written, versioned deliverable that feeds the next one.

What it gave me: <strong>the discipline of a team without having one.</strong> Nothing gets coded without a written requirement, no requirement exists without an architecture decision behind it, and every story is built then reviewed in a fresh context.`,
        },
        alignment: 'left',
      },
    },
    {
      type: 'diagram',
      content: {
        svg: `<svg viewBox="0 0 800 250" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:'IBM Plex Mono',monospace">
  <defs>
    <marker id="bm-arr" markerWidth="8" markerHeight="7" refX="7" refY="3.5" orient="auto">
      <polygon points="0 0, 8 3.5, 0 7" fill="#111111"/>
    </marker>
  </defs>

  <!-- Sources -->
  <rect x="10" y="10" width="780" height="30" fill="#f2f2f2"/>
  <text x="400" y="29" text-anchor="middle" font-size="9" fill="#333333" letter-spacing="0.5">SOURCES · étude de marché · audit · stratégie de lancement · code existant</text>

  <!-- 1 Contexte -->
  <rect x="10" y="60" width="138" height="130" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
  <text x="22" y="80" font-size="8" fill="#888888" letter-spacing="1">ANALYSE</text>
  <text x="22" y="100" font-size="11" font-weight="700" fill="#111111">CONTEXTE</text>
  <text x="22" y="124" font-size="8.5" fill="#333333">AGENTS.md</text>
  <text x="22" y="140" font-size="8.5" fill="#333333">règles, pièges,</text>
  <text x="22" y="156" font-size="8.5" fill="#333333">projet brownfield</text>

  <line x1="149" y1="125" x2="166" y2="125" stroke="#111111" stroke-width="1.5" marker-end="url(#bm-arr)"/>

  <!-- 2 PRD -->
  <rect x="170" y="60" width="138" height="130" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
  <text x="182" y="80" font-size="8" fill="#888888" letter-spacing="1">PLANIFICATION</text>
  <text x="182" y="100" font-size="11" font-weight="700" fill="#111111">PRD</text>
  <text x="182" y="124" font-size="8.5" fill="#333333">26 exigences</text>
  <text x="182" y="140" font-size="8.5" fill="#333333">fonctionnelles</text>
  <text x="182" y="156" font-size="8.5" fill="#333333">6 non fonctionnelles</text>

  <line x1="309" y1="125" x2="326" y2="125" stroke="#111111" stroke-width="1.5" marker-end="url(#bm-arr)"/>

  <!-- 3 Architecture -->
  <rect x="330" y="60" width="138" height="130" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
  <text x="342" y="80" font-size="8" fill="#888888" letter-spacing="1">SOLUTIONING</text>
  <text x="342" y="100" font-size="11" font-weight="700" fill="#111111">ARCHITECTURE</text>
  <text x="342" y="124" font-size="8.5" fill="#333333">10 décisions</text>
  <text x="342" y="140" font-size="8.5" fill="#333333">AD-1 … AD-10</text>
  <text x="342" y="156" font-size="8.5" fill="#333333">schéma = code</text>

  <line x1="469" y1="125" x2="486" y2="125" stroke="#111111" stroke-width="1.5" marker-end="url(#bm-arr)"/>

  <!-- 4 Epics -->
  <rect x="490" y="60" width="138" height="130" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
  <text x="502" y="80" font-size="8" fill="#888888" letter-spacing="1">SOLUTIONING</text>
  <text x="502" y="100" font-size="11" font-weight="700" fill="#111111">EPICS</text>
  <text x="502" y="124" font-size="8.5" fill="#333333">5 epics</text>
  <text x="502" y="140" font-size="8.5" fill="#333333">23 stories</text>
  <text x="502" y="156" font-size="8.5" fill="#333333">1 sprint planifié</text>

  <line x1="629" y1="125" x2="646" y2="125" stroke="#111111" stroke-width="1.5" marker-end="url(#bm-arr)"/>

  <!-- 5 Build / Review -->
  <rect x="650" y="60" width="140" height="130" fill="#4CB8FF"/>
  <text x="662" y="80" font-size="8" fill="#111111" letter-spacing="1">IMPLÉMENTATION</text>
  <text x="662" y="100" font-size="11" font-weight="700" fill="#111111">BUILD ⇄ REVIEW</text>
  <text x="662" y="124" font-size="8.5" fill="#111111">1 story = 1 chat</text>
  <text x="662" y="140" font-size="8.5" fill="#111111">revue en contexte</text>
  <text x="662" y="156" font-size="8.5" fill="#111111">neuf, puis recette</text>

  <!-- Human in the loop -->
  <rect x="10" y="210" width="780" height="30" fill="#111111"/>
  <text x="400" y="229" text-anchor="middle" font-size="9" fill="#4CB8FF" letter-spacing="0.5">DÉCISIONS PRODUIT, UX ET MISE EN PROD · TOUJOURS VALIDÉES PAR MOI</text>
</svg>`,
        caption: {
          fr: 'Chaîne BMAD appliquée à Sklip : chaque livrable sert d\'entrée au suivant',
          en: 'BMAD chain applied to Sklip: each deliverable feeds the next',
        },
      },
    },
    {
      type: 'bullet_list',
      content: {
        heading_text: {
          fr: 'Comment je l\'ai adapté à un projet existant :',
          en: 'How I adapted it to an existing project:',
        },
        items: [
          {
            fr: 'Projet brownfield : les agents partent de mes documents (étude de marché, audit, stratégie) et du code déjà en production, pas d\'une page blanche.',
            en: 'Brownfield project: the agents start from my documents (market study, audit, strategy) and the code already in production, not from a blank page.',
          },
          {
            fr: 'La conception UX reste de mon côté : l\'agent UX ne produit rien sans demande explicite, la référence est mon design system.',
            en: 'UX design stays with me: the UX agent produces nothing unless asked, my design system is the reference.',
          },
          {
            fr: 'Les retouches rapides (texte, traduction, CSS ponctuel) sortent du cadre BMAD, pour ne pas alourdir le flux.',
            en: 'Quick fixes (copy, translation, one-off CSS) stay outside BMAD, to keep the flow light.',
          },
          {
            fr: 'Toute modification du schéma de base de données passe par une migration versionnée, et rien n\'est déployé en production sans mon accord.',
            en: 'Every database schema change goes through a versioned migration, and nothing reaches production without my sign-off.',
          },
        ],
      },
    },

    // ─── Problématique ───
    {
      type: 'heading',
      content: { text: { fr: 'Problématique', en: 'Problem statement' }, level: 2, alignment: 'left' },
    },
    {
      type: 'text',
      content: {
        text: {
          fr: `Pour obtenir une boucle à soi, un scratcher a aujourd'hui trois options : un disque de battle préenregistré (15 à 33 €, aucune personnalisation, tout le monde scratche les mêmes sons), un pressage sur mesure (200 à 500 €, lent, réservé aux compétiteurs) ou un logiciel audio généraliste (sans aucune notion de tour de platine). <strong>Aucune n'est à la fois personnalisable, rapide et abordable.</strong>

S'y ajoute un problème moins visible : les sons « classiques » du scratch sont des enregistrements protégés, même sur une demi-seconde. Ils ne peuvent ni être distribués par un logiciel, ni être utilisés dans une vidéo ou une création originale.`,
          en: `To get a loop of their own, a scratcher has three options today: a pre-recorded battle record (€15 to €33, no customisation, everyone scratches the same sounds), a custom pressing (€200 to €500, slow, reserved for competitors) or a general-purpose audio editor (with no notion of a turntable turn). <strong>None is customisable, fast and affordable at once.</strong>

There is a less visible problem too: the "classic" scratch sounds are copyrighted recordings, even half a second of them. Software can't distribute them, and they can't be used in a video or an original work.`,
        },
        alignment: 'left',
      },
    },
    {
      type: 'quote',
      content: {
        text: {
          fr: 'Comment permettre à un scratcher de composer sa propre boucle skip-proof, juste au tour près, avec des sons qu\'il a le droit d\'utiliser, sans compétence audio ni budget de studio ?',
          en: 'How might we let a scratcher compose their own skip-proof loop, accurate to the turn, with sounds they are allowed to use, without audio skills or a studio budget?',
        },
        author: { fr: 'Problématique', en: 'How might we' },
      },
    },
    {
      type: 'bullet_list',
      content: {
        items: [
          {
            fr: 'Enjeu utilisateur : une boucle qui ne saute pas et qui sonne comme lui, obtenue en minutes et non en soirées.',
            en: 'User stake: a loop that never skips and sounds like them, made in minutes rather than evenings.',
          },
          {
            fr: 'Enjeu produit : rendre visible une contrainte physique (1800 ms) sans demander à l\'utilisateur de la calculer.',
            en: 'Product stake: make a physical constraint (1800 ms) visible without asking the user to compute it.',
          },
          {
            fr: 'Enjeu juridique : ne distribuer que des sons dont la provenance et la licence sont documentées.',
            en: 'Legal stake: only ship sounds whose origin and licence are documented.',
          },
          {
            fr: 'Enjeu business : gagner la confiance d\'une communauté restreinte avant toute ouverture publique.',
            en: 'Business stake: earn the trust of a small community before any public launch.',
          },
        ],
      },
    },

    // ─── Personae & JTBD ───
    {
      type: 'heading',
      content: { text: { fr: 'Personae et jobs to be done', en: 'Personas and jobs to be done' }, level: 2, alignment: 'left' },
    },
    {
      type: 'text',
      content: {
        text: {
          fr: 'Trois profils se dégagent de l\'étude. Ils partagent le même geste, mais pas le même usage de la boucle. Chaque job est écrit au format <strong>Quand… je veux… pour…</strong>, pour décrire la situation et le progrès attendu plutôt qu\'une fonctionnalité.',
          en: 'Three profiles emerge from the research. They share the same gesture, but not the same use of the loop. Each job follows the <strong>When… I want to… so I can…</strong> format, describing the situation and the progress sought rather than a feature.',
        },
        alignment: 'left',
      },
    },
    {
      type: 'heading',
      content: { text: { fr: 'Karim, 24 ans · le compétiteur', en: 'Karim, 24 · the competitor' }, level: 3, alignment: 'left' },
    },
    {
      type: 'text',
      content: {
        text: {
          fr: 'Scratcher de battle à Lyon, il prépare une routine pour une sélection régionale DMC. Deux heures de pratique par jour. Il scratche les mêmes disques que ses adversaires, découpe ses sons au jugé et voit sa boucle dériver au bout de quelques tours.',
          en: 'A battle scratcher in Lyon, preparing a routine for a regional DMC qualifier. Two hours of practice a day. He scratches the same records as his opponents, cuts his sounds by ear and watches his loop drift after a few turns.',
        },
        alignment: 'left',
      },
    },
    {
      type: 'bullet_list',
      content: {
        items: [
          {
            fr: 'Quand je prépare une routine de battle, je veux composer une boucle avec des sons qui me sont propres, pour être reconnu dès la première seconde.',
            en: 'When I prepare a battle routine, I want to compose a loop with sounds of my own, so I can be recognised from the first second.',
          },
          {
            fr: 'Quand je charge un son sous le vinyle, je veux qu\'il tombe juste à chaque tour, pour ne jamais perdre le fil après un saut d\'aiguille.',
            en: 'When I load a sound under the vinyl, I want it to land right on every turn, so I can keep going after a needle skip.',
          },
        ],
      },
    },
    {
      type: 'heading',
      content: { text: { fr: 'Nadia, 36 ans · l\'enseignante', en: 'Nadia, 36 · the teacher' }, level: 3, alignment: 'left' },
    },
    {
      type: 'text',
      content: {
        text: {
          fr: 'Professeure de scratch dans une école de DJ à Bordeaux, une trentaine d\'élèves. Elle prépare un nouvel exercice chaque semaine, le soir, sans outil adapté, et ses élèves n\'ont pas les mêmes disques à la maison.',
          en: 'A scratch teacher at a DJ school in Bordeaux, around thirty students. She prepares a new exercise every week, in the evening, with no suitable tool, and her students don\'t own the same records at home.',
        },
        alignment: 'left',
      },
    },
    {
      type: 'bullet_list',
      content: {
        items: [
          {
            fr: 'Quand un élève débute, je veux découper le tour en moins de slices, pour qu\'il entende chaque attaque distinctement.',
            en: 'When a student is starting out, I want to split the turn into fewer slices, so they can hear each attack clearly.',
          },
          {
            fr: 'Quand le cours se termine, je veux transmettre le fichier, pour que l\'élève s\'entraîne sur le même support que moi.',
            en: 'When the lesson ends, I want to share the file, so the student can practise on the same material as me.',
          },
        ],
      },
    },
    {
      type: 'heading',
      content: { text: { fr: 'Théo, 19 ans · le créateur de contenu', en: 'Théo, 19 · the content creator' }, level: 3, alignment: 'left' },
    },
    {
      type: 'text',
      content: {
        text: {
          fr: 'Portablist à Marseille, il scratche sur platine portable et publie trois vidéos courtes par semaine. Ses vidéos sont régulièrement bloquées pour des samples protégés, et les outils audio sont pensés pour un ordinateur.',
          en: 'A portablist in Marseille who scratches on a portable turntable and posts three short videos a week. His videos regularly get blocked over copyrighted samples, and audio tools are built for a computer.',
        },
        alignment: 'left',
      },
    },
    {
      type: 'bullet_list',
      content: {
        items: [
          {
            fr: 'Quand je prépare une vidéo, je veux des sons dont la provenance est claire, pour que la plateforme ne la bloque pas.',
            en: 'When I prepare a video, I want sounds with a clear origin, so the platform doesn\'t block it.',
          },
          {
            fr: 'Quand j\'ai une idée en déplacement, je veux composer sur mon téléphone, pour ne pas la perdre.',
            en: 'When I get an idea on the go, I want to compose on my phone, so I don\'t lose it.',
          },
        ],
      },
    },
    {
      type: 'text',
      content: {
        text: {
          fr: '<strong>Hors cible en v1</strong> : les DJs de mix qui ne scratchent pas, et les producteurs qui cherchent un logiciel audio complet. Les nommer évite d\'ajouter des fonctions qui alourdiraient l\'outil. Ces personae restent des hypothèses de travail, construites à partir de l\'étude de marché et de ma pratique de DJ ; la beta sert à les confronter à de vrais utilisateurs.',
          en: '<strong>Out of scope for v1</strong>: mix DJs who don\'t scratch, and producers looking for a full audio editor. Naming them keeps features that would weigh the tool down out. These personas remain working hypotheses, built from the market study and my own DJ practice; the beta exists to test them against real users.',
        },
        alignment: 'left',
      },
    },

    // ─── Solution ───
    {
      type: 'heading',
      content: { text: { fr: 'La solution : un compositeur et une librairie', en: 'The solution: a composer and a library' }, level: 2, alignment: 'left' },
    },
    {
      type: 'text',
      content: {
        text: {
          fr: 'Un séquenceur sans sons utilisables ne sert à rien. Une librairie sans outil pour caler les sons au tour près non plus. <strong>J\'ai conçu les deux ensemble, comme un seul produit.</strong>',
          en: 'A sequencer without usable sounds is useless. So is a library without a tool to fit sounds to the turn. <strong>I designed both together, as one product.</strong>',
        },
        alignment: 'left',
      },
    },
    {
      type: 'diagram',
      content: {
        svg: `<svg viewBox="0 0 800 270" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:'IBM Plex Mono',monospace">
  <defs>
    <marker id="so-arr" markerWidth="8" markerHeight="7" refX="7" refY="3.5" orient="auto">
      <polygon points="0 0, 8 3.5, 0 7" fill="#111111"/>
    </marker>
  </defs>

  <!-- LIBRAIRIE -->
  <rect x="10" y="10" width="230" height="250" fill="#ffffff" stroke="#4CB8FF" stroke-width="1.5"/>
  <rect x="10" y="10" width="230" height="42" fill="#4CB8FF"/>
  <text x="25" y="32" font-size="10" font-weight="700" fill="#111111" letter-spacing="1">LIBRAIRIE</text>
  <text x="25" y="45" font-size="7" fill="#111111">Sons originaux, libres de droits</text>
  <rect x="25" y="70" width="4" height="4" fill="#111111"/><text x="38" y="77" font-size="9" fill="#333333">Sound FX</text>
  <rect x="25" y="95" width="4" height="4" fill="#111111"/><text x="38" y="102" font-size="9" fill="#333333">Drums</text>
  <rect x="25" y="120" width="4" height="4" fill="#111111"/><text x="38" y="127" font-size="9" fill="#333333">Sentences</text>
  <rect x="25" y="145" width="4" height="4" fill="#111111"/><text x="38" y="152" font-size="9" fill="#333333">Words</text>
  <line x1="25" y1="172" x2="225" y2="172" stroke="#dddddd" stroke-width="1"/>
  <text x="25" y="195" font-size="8.5" fill="#666666">Pré-écoute, recherche,</text>
  <text x="25" y="211" font-size="8.5" fill="#666666">durée affichée selon</text>
  <text x="25" y="227" font-size="8.5" fill="#666666">le pitch</text>

  <line x1="242" y1="135" x2="282" y2="135" stroke="#111111" stroke-width="1.5" marker-end="url(#so-arr)"/>

  <!-- VINYLE : pathLength = 1800, chaque tiret est exprimé en ms -->
  <circle cx="400" cy="135" r="112" fill="#111111"/>
  <circle cx="400" cy="135" r="88" fill="none" stroke="#2a2a2a" stroke-width="28"/>
  <g transform="rotate(-90 400 135)" fill="none" stroke-width="28">
    <circle cx="400" cy="135" r="88" pathLength="1800" stroke="#4CB8FF" stroke-dasharray="380 1420" stroke-dashoffset="-20"/>
    <circle cx="400" cy="135" r="88" pathLength="1800" stroke="#ffffff" stroke-dasharray="230 1570" stroke-dashoffset="-460"/>
    <circle cx="400" cy="135" r="88" pathLength="1800" stroke="#4CB8FF" stroke-dasharray="300 1500" stroke-dashoffset="-920"/>
    <circle cx="400" cy="135" r="88" pathLength="1800" stroke="#ffffff" stroke-dasharray="360 1440" stroke-dashoffset="-1370"/>
  </g>
  <g stroke="#111111" stroke-width="3">
    <line x1="400" y1="33" x2="400" y2="77"/><line x1="502" y1="135" x2="458" y2="135"/>
    <line x1="400" y1="237" x2="400" y2="193"/><line x1="298" y1="135" x2="342" y2="135"/>
  </g>
  <circle cx="400" cy="135" r="52" fill="#ffffff"/>
  <text x="400" y="133" text-anchor="middle" font-size="15" font-weight="700" fill="#111111">1800 ms</text>
  <text x="400" y="149" text-anchor="middle" font-size="7.5" fill="#666666">1 TOUR · 33⅓ RPM</text>
  <text x="400" y="262" text-anchor="middle" font-size="8" fill="#666666">COMPOSITEUR · 2 à 8 slices</text>

  <line x1="518" y1="135" x2="558" y2="135" stroke="#111111" stroke-width="1.5" marker-end="url(#so-arr)"/>

  <!-- EXPORT -->
  <rect x="560" y="10" width="230" height="250" fill="#111111"/>
  <text x="575" y="32" font-size="10" font-weight="700" fill="#4CB8FF" letter-spacing="1">EXPORT</text>
  <text x="575" y="45" font-size="7" fill="#aaaaaa">Prêt à charger dans le DVS</text>
  <rect x="575" y="70" width="4" height="4" fill="#4CB8FF"/><text x="588" y="77" font-size="9" fill="#dddddd">WAV ou MP3</text>
  <rect x="575" y="95" width="4" height="4" fill="#4CB8FF"/><text x="588" y="102" font-size="9" fill="#dddddd">Repères Serato intégrés</text>
  <rect x="575" y="120" width="4" height="4" fill="#4CB8FF"/><text x="588" y="127" font-size="9" fill="#dddddd">Un tour exact,</text>
  <text x="588" y="141" font-size="9" fill="#dddddd">sans dérive</text>
  <line x1="575" y1="172" x2="775" y2="172" stroke="#333333" stroke-width="1"/>
  <text x="575" y="195" font-size="8.5" fill="#aaaaaa">Serato · Traktor · Phase</text>
</svg>`,
        caption: {
          fr: 'Librairie → compositeur circulaire → export prêt pour le DVS',
          en: 'Library → circular composer → DVS-ready export',
        },
      },
    },
    {
      type: 'heading',
      content: { text: { fr: 'Le compositeur : une timeline qui a la forme du disque', en: 'The composer: a timeline shaped like the record' }, level: 3, alignment: 'left' },
    },
    {
      type: 'bullet_list',
      content: {
        items: [
          {
            fr: 'La timeline est un vinyle : on voit où chaque son tombe sur le tour, comme on le sentira sous la main.',
            en: 'The timeline is a vinyl record: you see where each sound lands on the turn, the way you\'ll feel it under your hand.',
          },
          {
            fr: 'Boucle fixe de 1800 ms, découpée en 2 à 8 slices selon le niveau ou le tempo recherché.',
            en: 'A fixed 1800 ms loop, split into 2 to 8 slices depending on skill level or target tempo.',
          },
          {
            fr: 'Accrochage magnétique aux demi-temps, pour placer juste sans y penser.',
            en: 'Magnetic snapping to half-beats, to place sounds accurately without thinking about it.',
          },
          {
            fr: 'Pitch par sample : la durée s\'ajuste et les sons voisins se décalent seuls pour ne pas se chevaucher.',
            en: 'Per-sample pitch: the duration adjusts and neighbouring sounds shift on their own so nothing overlaps.',
          },
          {
            fr: 'Utilisable au téléphone : composer dans le bus, tester le soir sur les platines.',
            en: 'Works on a phone: compose on the bus, test it on the decks in the evening.',
          },
        ],
      },
    },
    {
      type: 'heading',
      content: { text: { fr: 'La librairie : des sons écrits pour le scratch', en: 'The library: sounds written for scratching' }, level: 3, alignment: 'left' },
    },
    {
      type: 'text',
      content: {
        text: {
          fr: 'Les mots du scratch (« fresh », « yeah », les chiffres, l\'alphabet) n\'appartiennent à personne. Leurs enregistrements historiques, si. J\'ai donc choisi de <strong>produire les sons plutôt que de les collecter</strong>, avec des attaques franches, des voyelles tenues et une durée toujours inférieure à un tour.',
          en: 'Scratch words ("fresh", "yeah", numbers, the alphabet) belong to no one. Their historic recordings do. So I chose to <strong>produce the sounds rather than collect them</strong>, with sharp attacks, held vowels and a length always shorter than one turn.',
        },
        alignment: 'left',
      },
    },

    // ─── Génération de samples ───
    {
      type: 'heading',
      content: { text: { fr: 'Générer des samples libres de droits, en local', en: 'Generating royalty-free samples, locally' }, level: 2, alignment: 'left' },
    },
    {
      type: 'text',
      content: {
        text: {
          fr: `Pour les voix, j'ai écarté les services de synthèse vocale en ligne : coût à chaque génération, conditions d'utilisation qui peuvent changer, et des droits sur le résultat qui dépendent du fournisseur. J'ai choisi <strong>Qwen3-TTS VoiceDesign</strong>, un modèle open source publié sous licence Apache 2.0, qui tourne <strong>entièrement sur mon Mac</strong>.

Sa particularité : on décrit une voix en texte (« voix grave et éraillée de MC des années 90 ») et le modèle la crée. Aucune voix réelle n'est clonée, aucun enregistrement existant n'est réutilisé.`,
          en: `For voices, I ruled out online text-to-speech services: a cost on every generation, terms of use that can change, and rights over the output that depend on the provider. I chose <strong>Qwen3-TTS VoiceDesign</strong>, an open-source model released under the Apache 2.0 licence, which runs <strong>entirely on my Mac</strong>.

What sets it apart: you describe a voice in text ("deep, gravelly 90s MC voice") and the model creates it. No real voice is cloned, no existing recording is reused.`,
        },
        alignment: 'left',
      },
    },
    {
      type: 'diagram',
      content: {
        svg: `<svg viewBox="0 0 800 250" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:'IBM Plex Mono',monospace">
  <defs>
    <marker id="sg-arr" markerWidth="8" markerHeight="7" refX="7" refY="3.5" orient="auto">
      <polygon points="0 0, 8 3.5, 0 7" fill="#111111"/>
    </marker>
  </defs>

  <!-- 1 Écrire -->
  <rect x="10" y="10" width="138" height="150" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
  <text x="22" y="32" font-size="11" font-weight="700" fill="#111111">ÉCRIRE</text>
  <text x="22" y="72" font-size="26" font-weight="700" fill="#111111">246</text>
  <text x="22" y="100" font-size="8.5" fill="#333333">mots et phrases :</text>
  <text x="22" y="116" font-size="8.5" fill="#333333">interjections,</text>
  <text x="22" y="132" font-size="8.5" fill="#333333">chiffres, alphabet,</text>
  <text x="22" y="148" font-size="8.5" fill="#333333">phrases de battle</text>

  <line x1="149" y1="85" x2="166" y2="85" stroke="#111111" stroke-width="1.5" marker-end="url(#sg-arr)"/>

  <!-- 2 Décrire -->
  <rect x="170" y="10" width="138" height="150" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
  <text x="182" y="32" font-size="11" font-weight="700" fill="#111111">DÉCRIRE</text>
  <text x="182" y="72" font-size="26" font-weight="700" fill="#111111">8</text>
  <text x="182" y="100" font-size="8.5" fill="#333333">voix décrites</text>
  <text x="182" y="116" font-size="8.5" fill="#333333">en texte : hype man,</text>
  <text x="182" y="132" font-size="8.5" fill="#333333">MC boom bap,</text>
  <text x="182" y="148" font-size="8.5" fill="#333333">voix rauque…</text>

  <line x1="309" y1="85" x2="326" y2="85" stroke="#111111" stroke-width="1.5" marker-end="url(#sg-arr)"/>

  <!-- 3 Générer -->
  <rect x="330" y="10" width="138" height="150" fill="#4CB8FF"/>
  <text x="342" y="32" font-size="11" font-weight="700" fill="#111111">GÉNÉRER</text>
  <text x="342" y="72" font-size="26" font-weight="700" fill="#111111">2 850</text>
  <text x="342" y="100" font-size="8.5" fill="#111111">prises, 3 par phrase</text>
  <text x="342" y="116" font-size="8.5" fill="#111111">et par voix</text>
  <text x="342" y="132" font-size="8.5" fill="#111111">Qwen3-TTS</text>
  <text x="342" y="148" font-size="8.5" fill="#111111">VoiceDesign 1.7B</text>

  <line x1="469" y1="85" x2="486" y2="85" stroke="#111111" stroke-width="1.5" marker-end="url(#sg-arr)"/>

  <!-- 4 Traiter -->
  <rect x="490" y="10" width="138" height="150" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
  <text x="502" y="32" font-size="11" font-weight="700" fill="#111111">TRAITER</text>
  <text x="502" y="72" font-size="26" font-weight="700" fill="#111111">&lt;1 tour</text>
  <text x="502" y="100" font-size="8.5" fill="#333333">coupe au ras de</text>
  <text x="502" y="116" font-size="8.5" fill="#333333">l'attaque,</text>
  <text x="502" y="132" font-size="8.5" fill="#333333">normalisation,</text>
  <text x="502" y="148" font-size="8.5" fill="#333333">mono 44,1 kHz</text>

  <line x1="629" y1="85" x2="646" y2="85" stroke="#111111" stroke-width="1.5" marker-end="url(#sg-arr)"/>

  <!-- 5 Trier -->
  <rect x="650" y="10" width="140" height="150" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
  <text x="662" y="32" font-size="11" font-weight="700" fill="#111111">TRIER</text>
  <text x="662" y="72" font-size="26" font-weight="700" fill="#111111">1 / 3</text>
  <text x="662" y="100" font-size="8.5" fill="#333333">meilleure prise</text>
  <text x="662" y="116" font-size="8.5" fill="#333333">gardée à l'écoute,</text>
  <text x="662" y="132" font-size="8.5" fill="#333333">testée sous</text>
  <text x="662" y="148" font-size="8.5" fill="#333333">le vinyle</text>

  <!-- Bandeau local -->
  <rect x="10" y="180" width="252" height="60" fill="#111111"/>
  <text x="136" y="206" text-anchor="middle" font-size="16" font-weight="700" fill="#4CB8FF">0 €</text>
  <text x="136" y="226" text-anchor="middle" font-size="8" fill="#dddddd" letter-spacing="0.5">PAR GÉNÉRATION</text>
  <rect x="274" y="180" width="252" height="60" fill="#111111"/>
  <text x="400" y="206" text-anchor="middle" font-size="16" font-weight="700" fill="#4CB8FF">0 API</text>
  <text x="400" y="226" text-anchor="middle" font-size="8" fill="#dddddd" letter-spacing="0.5">100 % LOCAL, HORS LIGNE</text>
  <rect x="538" y="180" width="252" height="60" fill="#111111"/>
  <text x="664" y="206" text-anchor="middle" font-size="16" font-weight="700" fill="#4CB8FF">Apache 2.0</text>
  <text x="664" y="226" text-anchor="middle" font-size="8" fill="#dddddd" letter-spacing="0.5">USAGE COMMERCIAL AUTORISÉ</text>
</svg>`,
        caption: {
          fr: 'Chaîne de production des voix, du texte écrit au sample prêt pour la librairie',
          en: 'Voice production chain, from written text to a library-ready sample',
        },
      },
    },
    {
      type: 'bullet_list',
      content: {
        heading_text: {
          fr: 'Pourquoi un modèle local plutôt qu\'un service en ligne :',
          en: 'Why a local model rather than an online service:',
        },
        items: [
          {
            fr: 'Gratuit : une fois le modèle téléchargé (environ 4 Go), générer 3 ou 3 000 prises coûte la même chose. On peut itérer sans compter.',
            en: 'Free: once the model is downloaded (about 4 GB), generating 3 or 3,000 takes costs the same. Iteration is unlimited.',
          },
          {
            fr: 'Sans dépendance : pas de compte, pas de quota, pas de conditions d\'utilisation qui changent. La licence Apache 2.0 autorise l\'usage commercial et ne revendique aucun droit sur les sons produits.',
            en: 'No dependency: no account, no quota, no terms of use that change. The Apache 2.0 licence allows commercial use and claims no rights over the generated sounds.',
          },
          {
            fr: 'Traçable : pour chaque son, je sais quel outil, quelle licence, quelle description de voix et quelle date. C\'est ce qui permet de promettre aux utilisateurs des sons utilisables en vidéo et en création.',
            en: 'Traceable: for every sound, I know which tool, which licence, which voice description and which date. That\'s what lets me promise users sounds they can use in videos and original work.',
          },
        ],
      },
    },
    {
      type: 'text',
      content: {
        text: {
          fr: 'Les effets sonores et les percussions suivent la même logique sans aucun modèle : <strong>28 sons synthétisés par script</strong> (lasers, risers, textures, kick, snare…), en pure synthèse numérique, reproductibles à l\'identique à chaque exécution.',
          en: 'Sound effects and drums follow the same logic without any model: <strong>28 sounds synthesised by script</strong> (lasers, risers, textures, kick, snare…), pure digital synthesis, reproducible bit for bit on every run.',
        },
        alignment: 'left',
      },
    },

    {
      type: 'divider',
      content: { style: 'dots' },
    },
    {
      type: 'text',
      content: {
        text: {
          fr: "www.sklip.studio",
          en: "www.sklip.studio",
        },
        alignment: 'left',
      },
    },
  ],
};
