import type { Contact } from "./contacts"

export interface Residence {
  slug: string             // identificativo unico, usato negli URL: /serate/<slug>
  residencName: string
  title: string
  description: string
  image: string
  contact: Contact[]
}

export const residences: Residence[] = [
    {
        slug: 'residenza-in-glab',
        residencName: 'G-Lab',
        title: 'Residenza in G-Lab',
        description: "G-Lab Laboratorio di Idee APS è un'Associazione di Promozione Sociale attiva a San Ginesio e nella Val di Fiastra (provincia di Macerata), nata per promuovere iniziative culturali, sociali, formative e legate al territorio.",
        image: '/img/residences/glab.jpeg',
        contact: [{type: 'email', label: 'Email', value: 'glab.sanginesio@gmail.com', href:'mailto:glab.sanginesio@gmail.com'}]
    }
]