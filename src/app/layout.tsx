import type { Metadata } from 'next'
import './globals.css'
import { LangProvider } from '@/components/LangProvider'

export const metadata: Metadata = {
  title: 'SPICE MPL Interclub Championship 2027',
  description:
    'Mauritius Padel League · SPICE MPL Interclub Championship 2027 — founding season, provisional calendar, 7 divisions, 18 affiliated clubs. / Saison fondatrice, calendrier prévisionnel, 7 divisions, 18 clubs affiliés.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  )
}
