export interface Location {
  location: string
  address: string
}

export interface ParkingSite {
  label: string
  address?: string
  mapsURL: string
}

export interface Event {
  id: string             // identificativo unico, usato negli URL: /serate/<slug>
  title?: string
  description?: string
  locationEvent: Location
  image?: string
  bookingUrl?: string      // facoltativo: prenotazione esterna
  attendance?: number      // facoltativo: persone presenti (da compilare dopo la serata)
  seats: number
  parkingSites?: ParkingSite[]

  residenceSlug?: string
}

export const events: Event[] = [
  {
    id: 'glab-1213122026',
    title: 'Proiezione di "NAZA"',
    residenceSlug: 'residenza-in-glab',
    locationEvent: {location: 'Sede Associazione G-Lab', address: 'Via Giacomo Matteotti 25, San Ginesio'},
    image: '/img/events/naza_1213122026.png',
    seats: 22,
    parkingSites: [
      {
        label: 'Parcheggio ostello comunale',
        address: 'Via Vittorio Veneto 4, 62026 San Ginesio (MC)',
        mapsURL: 'https://maps.app.goo.gl/BGUGoKSTY1NkXVf26?g_st=aw' 
      },{
        label: 'Parcheggio scuola',
        address: 'Via Roma 27, 62026 San Ginesio (MC)',
        mapsURL: 'https://maps.app.goo.gl/MCquYez9r5bR4Dno7?g_st=aw' 
      },{
        label: 'Parcheggio Piazza Centrale',
        address: 'Piazza Alberico Gentili, 62026 San Ginesio (MC)',
        mapsURL: 'https://maps.app.goo.gl/vWTZCiRAi9JyKwuo9?g_st=aw' 
      }
    ]
  },
  {
    id: 'glab-08012027',
    title: 'Proiezione di "Memoria del Lampo"',
    residenceSlug: 'residenza-in-glab',
    locationEvent: {location: 'Oratorio San Filippo Neri', address: 'C.so Scipione Gentili, San Ginesio'},
    image: '/img/events/memoria_del_lampo_08012027.jpg',
    seats: 50,
    parkingSites: [
      {
        label: 'Parcheggio ostello comunale',
        address: 'Via Vittorio Veneto 4, 62026 San Ginesio (MC)',
        mapsURL: 'https://maps.app.goo.gl/BGUGoKSTY1NkXVf26?g_st=aw' 
      },{
        label: 'Parcheggio scuola',
        address: 'Via Roma 27, 62026 San Ginesio (MC)',
        mapsURL: 'https://maps.app.goo.gl/MCquYez9r5bR4Dno7?g_st=aw' 
      },{
        label: 'Parcheggio Piazza Centrale',
        address: 'Piazza Alberico Gentili, 62026 San Ginesio (MC)',
        mapsURL: 'https://maps.app.goo.gl/vWTZCiRAi9JyKwuo9?g_st=aw' 
      }
    ]
  },
]

