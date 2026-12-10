// app/data/projects.ts
export type ProjectStatus = 'active' | 'upcoming' | 'completed' // in corso | in preparazione
export type ProjectKind = 'festival' | 'rassegna' | 'evento'

export interface Highlight {
  icon: string   // nome di un'icona Lucide, es. 'Clapperboard', 'Users', 'Trophy', 'MessageCircle'
  title: string
  text: string
}

export interface Project {
  // --- base (card in home) ---
  slug: string
  title: string
  kind: ProjectKind
  status: ProjectStatus
  location: string            // es. 'CineTeatro Don Bosco, Tolentino (MC)'
  period: string              // testo libero: 'Maggio 2027', 'Estate 2027'
  description: string         // 1–2 frasi per la card
  image: string
  featured?: boolean

  // --- pagina di dettaglio ---
  tagline?: string            // 'Una città da riaccendere'
  logo?: string               // logo del progetto, se ne ha uno
  logoLight?: string               // logo del progetto, se ne ha uno
  quote?: string              // citazione nell'apertura
  intro: string[]             // sezione "Il progetto": un elemento per paragrafo
  highlights?: Highlight[]    // i punti con icona

  story?: { text: string[], quote?: string }     // "Perché nasce"

  call?: {                    // "Come partecipare": solo bandi e concorsi
    text: string[]
    url: string               // es. pagina FilmFreeway
    label?: string         // 'Vai a filmfreeway'
    platform?: string         // 'FilmFreeway'
    deadline?: string         // 'AAAA-MM-GG'
    rulesUrl?: string       // 'PDF regolamento'
  }

  prize?: { title: string, text: string[] }

  venue: { name: string, text: string[], image?: string }

  closing?: string

  supportUrl?: string         // "Sostieni"
}

export const projects: Project[] = [
  {
    slug: 'distesi-short-festival-2027',
    title: 'Distesi Short Festival 2027',
    kind: 'festival',
    status: 'upcoming',
    location: 'CineTeatro Don Bosco, Tolentino (MC)',
    period: '7-8 Maggio 2027',
    description:
      'Due serate di cortometraggi, incontri e nuove prospettive per riportare il cinema al centro della vita culturale di Tolentino.',
    image: '/img/progetti/short-fest-2027-image.jpeg', // DA SOSTITUIRE con una foto del CineTeatro
    featured: true,

    tagline: 'Una città da riaccendere',
    logo: '/img/progetti/short-fest-2027-rosso.png',
    logoLight: '/img/progetti/short-fest-2027-bianco.png',
    quote: 'Il cinema come luogo d\'incontro, crescita e comunità.',

    intro: [
      "Il <strong>DISTESI SHORT FESTIVAL</strong> nasce a Tolentino per dare spazio alle nuove voci del cinema indipendente e valorizzare il cortometraggio come forma di espressione, ricerca e racconto. Due giornate di proiezioni, incontri con autori e professionisti, premi e momenti di confronto, per avvicinare il pubblico al cinema e creare nuove connessioni tra storie, persone e territorio.",
      'Due serate di proiezioni, incontri con autori e professionisti del settore, premi e momenti di confronto, in una cornice che unisce tradizione e innovazione.',
    ],
    highlights: [
      { icon: 'Clapperboard', title: 'Cortometraggi', text: 'Max 20 minuti, nessun limite di genere' },
      { icon: 'Users', title: 'Giuria qualificata', text: 'Professionisti del mondo del cinema' },
      { icon: 'Trophy', title: 'Premi speciali', text: 'Premio Distesi e premi tecnici' },
      { icon: 'MessageCircle', title: 'Incontri e ospiti', text: 'Dialogo con autori e pubblico' },
    ],

    story: {
      text: [
        "Il <strong>DISTESI SHORT FESTIVAL</strong> nasce dalla volontà di portare l'esperienza cinematografica di DISTESI oltre le rassegne estive, dando vita a un nuovo appuntamento dedicato al cortometraggio nella provincia di Macerata. Un progetto che vuole ampliare le occasioni di incontro tra cinema e pubblico e, allo stesso tempo, contribuire a restituire vita al CineTeatro Don Bosco, uno spazio storico di Tolentino da riscoprire e valorizzare. ",
      ],
      quote: 'Un luogo storico che torna a vivere attraverso il cinema.',
    },

    call: {
      text: [
        "Le iscrizioni al <strong>DISTESI SHORT FESTIVAL</strong> avvengono attraverso la piattaforma FilmFreeway e sono aperte a cortometraggi di ogni genere, della durata massima di 20 minuti. Il concorso si articola in due categorie: una internazionale, aperta ai cortometraggi italiani e stranieri, e una dedicata alle opere di autori marchigiani, per valorizzare il talento cinematografico del territorio. Le opere selezionate saranno proiettate durante il Festival e valutate da una giuria di professionisti del settore. Consulta il regolamento completo per conoscere requisiti, scadenze e modalità di partecipazione."
      ],
      url: 'https://filmfreeway.com/DistesiShortFestival',
      platform: 'FilmFreeway',
      label: 'Iscrivi il tuo corto',
      rulesUrl: '/docs/regolamento-distesi-short-fest-2027.pdf' 
      // deadline: '2027-03-31',      // DA CHIEDERE all'associazione
    },

    prize: {
      title: 'Premio Distesi',
      text: [
        "Oltre ai riconoscimenti assegnati dalla giuria nelle diverse categorie in concorso, il Festival prevede il <strong>PREMIO DISTESI</strong>, un riconoscimento speciale che l'associazione organizzatrice si riserva di attribuire a un cortometraggio della Selezione Ufficiale. L'opera premiata potrà essere inserita nella programmazione delle rassegne estive di DISTESI Film Project, con l'opportunità di raggiungere nuovi pubblici e proseguire il proprio percorso oltre le giornate del Festival.",
      ],
    },

    venue: {
      name: 'CineTeatro Don Bosco',
      text: [
        "Il <strong>DISTESI SHORT FESTIVAL</strong> trova casa al CineTeatro Don Bosco di Tolentino, uno spazio legato alla memoria culturale della città che il festival vuole contribuire a riportare al centro della vita collettiva. Attraverso proiezioni, incontri e momenti di condivisione, il cinema diventa l'occasione per riscoprire un luogo e immaginarne nuove possibilità, restituendogli il ruolo di punto d'incontro per la comunità."
      ],
      image: '/img/progetti/auditorium-tolentino.png', // DA SOSTITUIRE con una foto della sala
    },

    closing:
      'Il Distesi Short Festival è parte di un progetto più ampio: portare il cinema fuori dai luoghi convenzionali e creare occasioni di incontro, partecipazione e crescita culturale.',
    supportUrl: '/supports',
  },
]
