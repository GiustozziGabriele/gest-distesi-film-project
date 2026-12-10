export interface Booking {
    type: string
    label: string
    url?: string
    phone?: string
    instructions?: string
}

export interface Activity {
    id: string
    title: string
    description: string
    startTime?: string
    endTime?: string
    bookingRequired: boolean
    bookingDetails: Booking
}

export const activities:  Activity[] = [
    {
        id: '001',
        title: 'Aperitivo',
        description:" Si svolgerà alla fine della prima proiezione e si concluderà all'inizio della seconda proiezione.",
        startTime: '18:30',
        bookingRequired: true,
        bookingDetails: {type: 'phone', label: 'Prenota telefonicamente', phone: '+39 3312057330'}
    },
    {
        id: '002',
        title: 'Aperitivo',
        description:" Si svolgerà alla fine della prima proiezione e si concluderà all'inizio della seconda proiezione.",
        startTime: '17:30',
        bookingRequired: true,
        bookingDetails: {type: 'phone', label: 'Prenota telefonicamente', phone: '+39 3312057330'}
    },
]