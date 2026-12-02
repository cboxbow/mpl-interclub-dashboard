import type { L } from './types'

export type Club = { name: string; zone: L<string>; place: string; logo?: string }

const N: L<string> = { fr: 'Nord', en: 'North' }
const W: L<string> = { fr: 'Ouest', en: 'West' }
const C: L<string> = { fr: 'Centre', en: 'Centre' }
const E: L<string> = { fr: 'Est', en: 'East' }

export const clubs: Club[] = [
  { name: 'Caña Beau Plan', zone: N, place: 'Beau Plan', logo: 'cana-padel.png' },
  { name: 'Club Med Albion', zone: W, place: 'Albion', logo: 'club-med.png' },
  { name: 'Urban Sport Grand Baie', zone: N, place: 'Grand Baie', logo: 'urban-sport.png' },
  { name: 'Urban Sport Black River', zone: W, place: 'Black River', logo: 'urban-sport.png' },
  { name: 'SPARC Cascavelle', zone: W, place: 'Cascavelle', logo: 'sparc.png' },
  { name: 'RM Club Tamarin', zone: W, place: 'Tamarin', logo: 'rm-tamarin.png' },
  { name: 'I Padel by RM Hennessy', zone: C, place: 'Hennessy', logo: 'ipadel-rm.png' },
  { name: 'RM Club Forbach', zone: N, place: 'Grand Baie', logo: 'rm-grand-baie-v2.png' },
  { name: 'Labourdonnais Mapou', zone: N, place: 'Mapou', logo: 'labourdonnais-v2.png' },
  { name: 'I Padel by RM Port Chambly', zone: C, place: 'Port Chambly', logo: 'ipadel-rm.png' },
  { name: 'Studio by RM Azuri', zone: E, place: 'Azuri', logo: 'studio-rm.png' },
  { name: 'Isla Padel Grand Baie', zone: N, place: 'Grand Baie', logo: 'isla-padel-v2.png' },
  { name: 'Terres Brunes Sports & Leisure', zone: W, place: 'Tamarin', logo: 'terres-brunes.png' },
  { name: 'Mont Choisy Golf', zone: N, place: 'Mont Choisy', logo: 'mont-choisy.png' },
  { name: 'Oxygen Moka', zone: C, place: 'Moka', logo: 'oxygen.png' },
  { name: 'Club House Black River', zone: W, place: 'Black River', logo: 'club-house-tamarin.png' },
  { name: 'Energia Pointe aux Canonniers', zone: N, place: 'Pointe aux Canonniers', logo: 'energia.png' },
  { name: 'Moka Rangers', zone: C, place: 'Moka' },
]

export const clubsSection = {
  eyebrow: { fr: 'Une île, 18 clubs', en: 'One island, 18 clubs' } as L<string>,
  title: { fr: 'Les clubs affiliés MPL', en: 'MPL affiliated clubs' } as L<string>,
  intro: {
    fr: 'Les 18 clubs affiliés à la Mauritius Padel League. La liste des équipes engagées sera publiée après la clôture des inscriptions.',
    en: 'The 18 clubs affiliated to the Mauritius Padel League. The list of registered teams will be published once registrations close.',
  } as L<string>,
  note: {
    fr: 'Participation et nombre d’équipes par club : à confirmer par chaque club.',
    en: 'Participation and number of teams per club: to be confirmed by each club.',
  } as L<string>,
}
