import type { L } from './types'

export const SEASON_START = '2027-02-19T00:00:00+04:00' // Matchday 1 (provisional)

export const stats: { value: string; label: L<string> }[] = [
  { value: '64', label: { fr: 'équipes maximum', en: 'teams maximum' } },
  { value: '7', label: { fr: 'divisions', en: 'divisions' } },
  { value: '10', label: { fr: 'Friday Nights', en: 'Friday Nights' } },
  { value: '18', label: { fr: 'clubs affiliés', en: 'affiliated clubs' } },
  { value: '1 977', label: { fr: 'joueurs inscrits MPL', en: 'registered MPL players' } },
]

export const statsNote: L<string> = {
  fr: 'Joueurs inscrits sur la plateforme MPL au 2 décembre 2026. Nombre d’équipes : maximum prévisionnel, selon les inscriptions des clubs.',
  en: 'Players registered on the MPL platform as at 2 December 2026. Number of teams: provisional maximum, subject to club registrations.',
}

export const nav: { id: string; label: L<string> }[] = [
  { id: 'format', label: { fr: 'Format', en: 'Format' } },
  { id: 'calendar', label: { fr: 'Calendrier', en: 'Calendar' } },
  { id: 'divisions', label: { fr: 'Divisions', en: 'Divisions' } },
  { id: 'clubs', label: { fr: 'Clubs', en: 'Clubs' } },
  { id: 'rules', label: { fr: 'Règles', en: 'Rules' } },
  { id: 'partners', label: { fr: 'Partenaires', en: 'Partners' } },
  { id: 'contact', label: { fr: 'Contact', en: 'Contact' } },
]

export const hero = {
  kicker: { fr: 'Saison fondatrice 2027 · Calendrier prévisionnel', en: 'Founding season 2027 · Provisional calendar' } as L<string>,
  title: 'SPICE MPL Interclub Championship',
  titlePartner: { fr: 'Partenaire titre · appellation provisoire', en: 'Title partner · provisional name' } as L<string>,
  year: '2027',
  tagline: 'Every club. Every player. Every point counts.',
  intro: {
    fr: 'Le championnat qui rassemble les clubs de l’île Maurice dans une même identité sportive : dix Friday Nights, plusieurs clubs hôtes en simultané, du terrain local jusqu’aux titres de fin de saison.',
    en: 'The championship that brings the clubs of Mauritius together under one sporting identity: ten Friday Nights, several host clubs at the same time, from the local court to the season-ending titles.',
  } as L<string>,
  ctaCalendar: { fr: 'Voir le calendrier', en: 'View the calendar' } as L<string>,
  ctaClubs: { fr: 'Les clubs', en: 'The clubs' } as L<string>,
  countdownLabel: { fr: 'Matchday 1 · coup d’envoi prévu le 19 février 2027', en: 'Matchday 1 · kick-off planned 19 February 2027' } as L<string>,
  days: { fr: 'jours', en: 'days' } as L<string>,
}

export const format = {
  eyebrow: { fr: 'Le championnat', en: 'The championship' } as L<string>,
  title: { fr: 'Friday Nights, sous les projecteurs', en: 'Friday Nights, under the lights' } as L<string>,
  intro: {
    fr: 'Une saison fondatrice pensée pour les clubs : des rencontres le vendredi soir, sur plusieurs sites à la fois, avec une identité commune.',
    en: 'A founding season designed around the clubs: Friday night fixtures across several sites at once, under one common identity.',
  } as L<string>,
  cards: [
    {
      icon: 'clock',
      title: { fr: '17h00 – 21h00', en: '17:00 – 21:00' },
      text: {
        fr: 'Dix Interclub Friday Nights, de février à novembre 2027, avec une pause en août.',
        en: 'Ten Interclub Friday Nights, from February to November 2027, with a break in August.',
      },
    },
    {
      icon: 'map',
      title: { fr: 'Plusieurs clubs hôtes', en: 'Several host clubs' },
      text: {
        fr: 'Les rencontres se jouent en simultané dans plusieurs clubs de l’île : jusqu’à 32 rencontres par vendredi sur les six premières journées.',
        en: 'Fixtures are played at the same time in several clubs across the island: up to 32 ties per Friday over the first six rounds.',
      },
    },
    {
      icon: 'users',
      title: { fr: 'Trois doubles par rencontre', en: 'Three doubles per tie' },
      text: {
        fr: 'Chaque rencontre oppose deux clubs sur trois matchs de double. Jusqu’à 228 rencontres et 684 matchs sur la saison.',
        en: 'Each tie pits two clubs against each other over three doubles matches. Up to 228 ties and 684 matches over the season.',
      },
    },
    {
      icon: 'trophy',
      title: { fr: 'Sept divisions', en: 'Seven divisions' },
      text: {
        fr: 'Quatre divisions hommes et trois divisions femmes, du niveau Masters au niveau Rising.',
        en: 'Four men’s and three women’s divisions, from the Masters level to the Rising level.',
      },
    },
  ] as { icon: string; title: L<string>; text: L<string> }[],
  note: {
    fr: 'Chiffres prévisionnels : maximum théorique avec 64 équipes, à confirmer à la clôture des inscriptions des clubs.',
    en: 'Forecast figures: theoretical maximum with 64 teams, to be confirmed when club registrations close.',
  } as L<string>,
}
