export interface Booking {
    type: string
    label: string
    url?: string
    phone?: string
    instructions?: string
}

export interface Film {
    id: string
    title: string
    description: string
    image?: string
    durationMinutes: number
    languages: string[]
    subtitles: string[] | null
    year: number

    director: string
    screenwriter?: string
    cinematography?: string
    producer?: string
    distributor?: string
}

export interface Projection {
    id: string             // identificativo unico
    date: string             // formato 'AAAA-MM-GG', es. '2027-06-19'
    doorsTime?: string       // facoltativo: apertura, es. '20:30'
    startTime: string        // inizio film, es. '21:30'
    film: string | Film | null        // null = film a sorpresa
    projectSlug?: string     // facoltativo: progetto a cui appartiene la proiezione
    eventSlug?: string     // facoltativo: evento a cui appartiene la proiezione
    attendance?: number      // facoltativo: persone presenti (da compilare dopo la serata)
    
    bookingRequired: boolean
    bookingDetails: Booking
}

export interface ProjectionWithFilm extends Omit<Projection, 'film'> {
    film: Film | null
}

export const projections: Projection[] = [
    {
        id: 'glab-1213122026-01',
        date: '2026-12-12',
        doorsTime: '16:30',
        startTime: '17:00',
        film: '001',
        eventSlug: 'glab-1213122026',
        bookingRequired: true,
        bookingDetails: {type: 'web', label: 'Prenota il tuo posto' }
    },
    {
        id: 'glab-1213122026-02',
        date: '2026-12-12',
        doorsTime: '16:30',
        startTime: '21:00',
        film: '001',
        eventSlug: 'glab-1213122026',
        bookingRequired: true,
        bookingDetails: {type: 'web', label: 'Prenota il tuo posto' }
    },
    {
        id: 'glab-1213122026-03',
        date: '2026-12-13',
        doorsTime: '15:30',
        startTime: '16:00',
        film: '001',
        eventSlug: 'glab-1213122026',
        bookingRequired: true,
        bookingDetails: {type: 'web', label: 'Prenota il tuo posto' }
    },
    {
        id: 'glab-1213122026-04',
        date: '2026-12-13',
        doorsTime: '15:30',
        startTime: '19:00',
        film: '001',
        eventSlug: 'glab-1213122026',
        bookingRequired: true,
        bookingDetails: {type: 'web', label: 'Prenota il tuo posto' }
    },
    {
        id: 'glab-08012027-01',
        date: '2027-01-08',
        doorsTime: '15:30',
        startTime: '19:00',
        film: '002',
        eventSlug: 'glab-08012027',
        bookingRequired: true,
        bookingDetails: {type: 'web', label: 'Prenota il tuo posto' }
    },
]



export const films: Film[] = [
    {
        id: '001',
        title: 'NAZA',
        description: "Di notte, sui tetti di Tel Aviv, ventiquattro voci anonime raccontano dall’interno il funzionamento di un apparato militare e tecnologico impiegato nelle operazioni israeliane a Gaza. Yuval Abraham e Rachel Szor trasformano anni di giornalismo investigativo in un racconto cinematografico sulla distanza fra una decisione e le sue conseguenze.",
        director: 'Yuval Abraham, Rachel Szor',
        screenwriter: 'Yuval Abraham, Rachel Szor',
        cinematography: 'Rachel Szor',
        producer: 'The Guardian, JW Films',
        distributor: 'I Wonder Pictures',
        year: 2026,
        durationMinutes: 80,
        languages: ['Inglese', 'Ebraico'],
        subtitles: ['Italiano'],
        image: '/img/events/naza_1213122026.png'
    },
    {
        id: '002',
        title: 'MEMORIA DEL LAMPO',
        description: "Sibilla, una giornalista radiofonica, si reca in un piccolo paese dell'Italia centrale per realizzare un documentario sonoro. Lì, nel 1982, una ragazza fu uccisa in un atto di violenza apparentemente inspiegabile. Attraverso voci e suoni, Sibilla evoca i fantasmi di un evento passato, registrando le ultime risonanze della sua memoria.",
        director: 'Riccardo Giacconi',
        screenwriter: 'Riccardo Giacconi, Sibilla Scinti Roger',
        cinematography: "Ahmad Al Zu'bi, Giulia Marzin",
        producer: 'Fabrizio Polpettini',
        distributor: 'La Bête, Botafuego',
        year: 2026,
        durationMinutes: 71,
        languages: ['Italiano'],
        subtitles: null,
        image: '/img/events/memoria_del_lampo_08012027.jpg'
    }
]