import { Mail, Phone, MapPin, Globe } from "@lucide/vue"

export type ContactType =
  | 'email'
  | 'phone'
  | 'address'
  | 'website'

export const contactIcons = {
  email: Mail,
  phone: Phone,
  address: MapPin,
  website: Globe
}

export interface Contact {
  type: ContactType
  label: string
  value: string
  href: string
}


