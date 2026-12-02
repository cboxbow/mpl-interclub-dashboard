import type { L } from './types'

export const calendar = {
  eyebrow: { fr: 'Saison 2027', en: 'Season 2027' } as L<string>,
  title: { fr: 'Calendrier prévisionnel', en: 'Provisional calendar' } as L<string>,
  intro: {
    fr: 'Un vendredi par mois environ, de février à novembre. Calendrier v3, sous réserve des inscriptions définitives des clubs.',
    en: 'Roughly one Friday a month, February to November. Calendar v3, subject to final club registrations.',
  } as L<string>,
  preseasonTitle: { fr: 'Avant le coup d’envoi', en: 'Road to kick-off' } as L<string>,
  preseason: [
    { date: { fr: '15 nov. – 11 déc.', en: '15 Nov – 11 Dec' }, label: { fr: 'Inscriptions des équipes', en: 'Team registrations' } },
    { date: { fr: '18 déc. 2026', en: '18 Dec 2026' }, label: { fr: 'Publication des divisions et poules', en: 'Divisions and pools published' } },
    { date: { fr: 'Sam. 9 janv. 2027', en: 'Sat 9 Jan 2027' }, label: { fr: 'Réunion des capitaines', en: 'Captains’ meeting' } },
    { date: { fr: 'Début févr. 2027 (à confirmer)', en: 'Early Feb 2027 (TBC)' }, label: { fr: 'Lancement officiel', en: 'Official Launch' } },
    { date: { fr: 'Ven. 19 févr. 2027', en: 'Fri 19 Feb 2027' }, label: { fr: 'Matchday 1 · coup d’envoi', en: 'Matchday 1 · kick-off' } },
  ] as { date: L<string>; label: L<string> }[],
  rows: [
    { date: { fr: 'Début févr. 2027 (à confirmer)', en: 'Early Feb 2027 (TBC)' }, round: { fr: 'Lancement officiel', en: 'Official Launch' }, text: { fr: 'Présentation de la saison aux clubs, aux médias et aux partenaires', en: 'Season presentation to clubs, media and partners' }, kind: 'event' },
    { date: { fr: 'Ven. 19 févr. 2027', en: 'Fri 19 Feb 2027' }, round: { fr: 'Matchday 1', en: 'Matchday 1' }, text: { fr: 'Coup d’envoi de la saison · toutes les divisions', en: 'Season kick-off · all divisions' }, kind: 'key' },
    { date: { fr: 'Ven. 19 mars 2027', en: 'Fri 19 Mar 2027' }, round: { fr: 'Matchday 2', en: 'Matchday 2' }, text: { fr: 'Phase de poules', en: 'Pool stage' }, kind: 'md' },
    { date: { fr: 'Ven. 16 avr. 2027', en: 'Fri 16 Apr 2027' }, round: { fr: 'Matchday 3', en: 'Matchday 3' }, text: { fr: 'Phase de poules', en: 'Pool stage' }, kind: 'md' },
    { date: { fr: 'Ven. 21 mai 2027', en: 'Fri 21 May 2027' }, round: { fr: 'Matchday 4', en: 'Matchday 4' }, text: { fr: 'Phase de poules', en: 'Pool stage' }, kind: 'md' },
    { date: { fr: 'Ven. 18 juin 2027', en: 'Fri 18 Jun 2027' }, round: { fr: 'Matchday 5', en: 'Matchday 5' }, text: { fr: 'Phase de poules', en: 'Pool stage' }, kind: 'md' },
    { date: { fr: 'Ven. 16 juil. 2027', en: 'Fri 16 Jul 2027' }, round: { fr: 'Matchday 6', en: 'Matchday 6' }, text: { fr: 'Fin de la phase de poules', en: 'End of the pool stage' }, kind: 'md' },
    { date: { fr: 'Août 2027', en: 'August 2027' }, round: { fr: 'Pause de mi-saison', en: 'Mid-season break' }, text: { fr: 'Aucune rencontre Interclub', en: 'No Interclub fixtures' }, kind: 'break' },
    { date: { fr: 'Ven. 17 sept. 2027', en: 'Fri 17 Sep 2027' }, round: { fr: 'Matchday 7', en: 'Matchday 7' }, text: { fr: 'Reprise après la pause · demi-finales', en: 'Back after the break · semi-finals' }, kind: 'key' },
    { date: { fr: 'Ven. 15 oct. 2027', en: 'Fri 15 Oct 2027' }, round: { fr: 'Matchday 8', en: 'Matchday 8' }, text: { fr: 'Finales · D2, D3, D4 hommes et D3 femmes', en: 'Finals · D2, D3, D4 men and D3 women' }, kind: 'key' },
    { date: { fr: 'Ven. 12 nov. 2027', en: 'Fri 12 Nov 2027' }, round: { fr: 'Matchday 9', en: 'Matchday 9' }, text: { fr: 'D1 hommes Masters et D2 femmes', en: 'D1 men Masters and D2 women' }, kind: 'md' },
    { date: { fr: 'Ven. 26 nov. 2027', en: 'Fri 26 Nov 2027' }, round: { fr: 'Matchday 10', en: 'Matchday 10' }, text: { fr: 'D1 hommes Masters et D2 femmes · clôture de la saison et remise des trophées', en: 'D1 men Masters and D2 women · season closing and trophies' }, kind: 'key' },
  ] as { date: L<string>; round: L<string>; text: L<string>; kind: 'event' | 'key' | 'md' | 'break' }[],
  note: {
    fr: 'Calendrier prévisionnel v3, sous réserve des inscriptions définitives des clubs. Les dates peuvent évoluer.',
    en: 'Provisional calendar v3, subject to final club registrations. Dates may change.',
  } as L<string>,
}

export const divisions = {
  eyebrow: { fr: 'Sept divisions', en: 'Seven divisions' } as L<string>,
  title: { fr: 'Du Masters au Rising', en: 'From Masters to Rising' } as L<string>,
  intro: {
    fr: 'Les divisions sont constituées à partir du classement MPL arrêté à la clôture des inscriptions. Une équipe maximum par club et par division.',
    en: 'Divisions are built from the MPL ranking fixed when registrations close. One team maximum per club and per division.',
  } as L<string>,
  menLabel: { fr: 'Hommes', en: 'Men' } as L<string>,
  womenLabel: { fr: 'Femmes', en: 'Women' } as L<string>,
  upTo: { fr: 'jusqu’à', en: 'up to' } as L<string>,
  teams: { fr: 'équipes', en: 'teams' } as L<string>,
  men: [
    { code: 'D1H', name: 'Masters', level: { fr: 'Élite nationale', en: 'National elite' }, teams: 6 },
    { code: 'D2H', name: 'Challenger', level: { fr: 'Très compétitif', en: 'Highly competitive' }, teams: 12 },
    { code: 'D3H', name: 'Open', level: { fr: 'Intermédiaire', en: 'Intermediate' }, teams: 12 },
    { code: 'D4H', name: 'Rising', level: { fr: 'Développement', en: 'Development' }, teams: 16 },
  ] as { code: string; name: string; level: L<string>; teams: number }[],
  women: [
    { code: 'D1F', name: 'Masters', level: { fr: 'Élite nationale', en: 'National elite' }, teams: 4 },
    { code: 'D2F', name: 'Challenger', level: { fr: 'Compétitif', en: 'Competitive' }, teams: 6 },
    { code: 'D3F', name: 'Open', level: { fr: 'Développement', en: 'Development' }, teams: 8 },
  ] as { code: string; name: string; level: L<string>; teams: number }[],
  note: {
    fr: 'Nombre d’équipes par division : maximum prévisionnel. Le format définitif dépend des inscriptions des clubs.',
    en: 'Teams per division: provisional maximum. The final format depends on club registrations.',
  } as L<string>,
}
