import type { L } from './types'

type Item = { icon: string; title: L<string>; text: L<string> }

export const rules = {
  eyebrow: { fr: 'Fair-play et simplicité', en: 'Fair play and simplicity' } as L<string>,
  title: { fr: 'Les règles essentielles', en: 'The key rules' } as L<string>,
  intro: {
    fr: 'Extraits du référentiel Interclub. Le règlement définitif est communiqué aux clubs.',
    en: 'Extracts from the Interclub reference rules. The final rulebook is shared with the clubs.',
  } as L<string>,
  items: [
    { icon: 'users', title: { fr: 'Trois paires par rencontre', en: 'Three pairs per tie' }, text: { fr: 'Trois doubles obligatoires. Entre 6 et 9 joueurs sur la feuille de match, un capitaine par équipe.', en: 'Three doubles are required. Between 6 and 9 players on the team sheet, one captain per team.' } },
    { icon: 'trophy', title: { fr: 'Points', en: 'Points' }, text: { fr: 'Victoire 3-0 : 3 points. Victoire 2-1 : 2 points, et 1 point pour l’équipe battue.', en: 'A 3-0 win earns 3 points. A 2-1 win earns 2 points, and the losing team gets 1 point.' } },
    { icon: 'shield', title: { fr: 'Play up autorisé, play down interdit', en: 'Play up allowed, play down forbidden' }, text: { fr: 'Un joueur peut évoluer dans une division supérieure à son niveau, jamais dans une division inférieure.', en: 'A player may play in a division above his or her level, never in a lower one.' } },
    { icon: 'flag', title: { fr: 'Un club par saison', en: 'One club per season' }, text: { fr: 'Le joueur choisit son club Interclub. Dès la première rencontre jouée, aucun transfert en cours de saison.', en: 'Players choose their Interclub club. From the first tie played, no transfer during the season.' } },
    { icon: 'id', title: { fr: 'Licence MPL', en: 'MPL licence' }, text: { fr: 'Une licence MPL valide est exigée pour tous les joueurs.', en: 'A valid MPL licence is required for all players.' } },
    { icon: 'scale', title: { fr: 'Départage', en: 'Tie-breaks' }, text: { fr: 'Victoires, paires gagnées, sets, jeux, confrontation directe, puis barrage neutre si nécessaire.', en: 'Wins, pairs won, sets, games, head-to-head, then a neutral play-off if needed.' } },
  ] as Item[],
  note: {
    fr: 'Règlement en cours de finalisation : certains points peuvent évoluer avant le début de la saison.',
    en: 'Rulebook being finalised: some points may change before the season starts.',
  } as L<string>,
}

export const partners = {
  eyebrow: { fr: 'Saison fondatrice', en: 'Founding season' } as L<string>,
  title: { fr: 'Devenez partenaire du championnat', en: 'Become a partner of the championship' } as L<string>,
  intro: {
    fr: 'Une première saison pour construire le championnat avec les clubs et ceux qui veulent y associer leur marque.',
    en: 'A first season to build the championship with the clubs and with those who want to associate their brand with it.',
  } as L<string>,
  titlePartner: {
    label: { fr: 'Partenaire titre', en: 'Title partner' } as L<string>,
    name: 'SPICE MPL Interclub Championship 2027',
    note: {
      fr: 'Appellation et logo à titre d’information, provisoires dans l’attente de la nouvelle identité de Spice.',
      en: 'Name and logo shown for information only; provisional pending Spice’s new brand identity.',
    } as L<string>,
  },
  items: [
    { icon: 'building', title: { fr: 'Présence sur site', en: 'On-site presence' }, text: { fr: 'Dix Friday Nights dans les clubs de l’île, là où se retrouvent joueurs, familles et supporters.', en: 'Ten Friday Nights in clubs across the island, where players, families and supporters meet.' } },
    { icon: 'video', title: { fr: 'Contenus et diffusion', en: 'Content and broadcast' }, text: { fr: 'Photos, vidéos et réseaux sociaux MSRA et MPL pour prolonger l’événement en ligne.', en: 'Photos, videos and the MSRA and MPL social channels to extend the event online.' } },
    { icon: 'handshake', title: { fr: 'Partenariat sur mesure', en: 'Tailored partnership' }, text: { fr: 'Un dossier de partenariat est disponible sur demande. Les conditions sont définies dans un accord écrit.', en: 'A partnership dossier is available on request. Terms are set out in a written agreement.' } },
  ] as Item[],
  cta: { fr: 'Nous contacter', en: 'Contact us' } as L<string>,
}

export const contact = {
  eyebrow: { fr: 'Contact', en: 'Contact' } as L<string>,
  title: { fr: 'Parlons du championnat', en: 'Let’s talk about the championship' } as L<string>,
  intro: { fr: 'Clubs, partenaires, médias : écrivez-nous.', en: 'Clubs, partners, media: get in touch.' } as L<string>,
  people: [
    { name: 'Christian Bezandry', role: { fr: 'Directeur national MPL', en: 'MPL National Director' }, phone: '+230 5254 1007', email: 'christian@padelleague.mu' },
    { name: 'Pascal Hoffmann', role: { fr: 'Mauritius Padel League', en: 'Mauritius Padel League' }, phone: '+230 5944 9474', email: 'pascal@padelleague.mu' },
    { name: 'Mathieu Vallet', role: { fr: 'Mauritius Padel League', en: 'Mauritius Padel League' }, phone: '+230 5979 2962', email: 'mathieu@padelleague.mu' },
  ] as { name: string; role: L<string>; phone: string; email: string }[],
  links: [
    { label: 'padelleague.mu', href: 'https://padelleague.mu/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@MauritiusSquash' },
  ],
}

export const footer = {
  org: 'Mauritius Squash Rackets Association · Mauritius Padel League',
  legal: {
    fr: 'Calendrier et format prévisionnels, sous réserve des inscriptions définitives des clubs.',
    en: 'Calendar and format are provisional, subject to final club registrations.',
  } as L<string>,
  updated: { fr: 'Mis à jour le 2 décembre 2026', en: 'Updated 2 December 2026' } as L<string>,
}
